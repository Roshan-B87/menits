import os
import json
import jwt
from fastapi import FastAPI, Request, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, field_validator
from typing import Optional
from dotenv import load_dotenv

load_dotenv()

try:
    from llm import understand_intent, generate_response, sanitize_input
    from tools import authorize_and_act
    from rate_limiter import rate_limiter
except ImportError:
    from .llm import understand_intent, generate_response, sanitize_input
    from .tools import authorize_and_act
    from .rate_limiter import rate_limiter

SECRET_KEY = os.environ.get("MOCK_API_SECRET_KEY", "dev_secret_key_change_in_production")
ALGORITHM = "HS256"
DEBUG = os.environ.get("DEBUG", "false").lower() == "true"

app = FastAPI(title="Mentis Core")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── In-memory conversation store (keyed by user_id) ──
conversation_store: dict[str, list[dict]] = {}
MAX_HISTORY_TURNS = 50  # Max turns to store per user


def get_user_from_token(token: str) -> dict:
    """Verify the JWT token and extract user info. Raises HTTPException on failure."""
    try:
        payload = jwt.decode(token, SECRET_KEY, algorithms=[ALGORITHM])
        return payload
    except jwt.ExpiredSignatureError:
        raise HTTPException(status_code=401, detail="Token has expired. Please log in again.")
    except jwt.InvalidTokenError:
        raise HTTPException(status_code=401, detail="Invalid token. Please log in again.")


def get_conversation_history(user_id: str) -> list:
    """Retrieve conversation history for a user."""
    return conversation_store.get(user_id, [])


def save_conversation_turn(user_id: str, role: str, content: str):
    """Save a conversation turn (user or assistant message)."""
    if user_id not in conversation_store:
        conversation_store[user_id] = []

    conversation_store[user_id].append({"role": role, "content": content})

    # Trim history if it exceeds the max
    if len(conversation_store[user_id]) > MAX_HISTORY_TURNS:
        conversation_store[user_id] = conversation_store[user_id][-MAX_HISTORY_TURNS:]


class ChatRequest(BaseModel):
    message: str

    @field_validator("message")
    @classmethod
    def validate_message(cls, v):
        if not v or not v.strip():
            raise ValueError("Message cannot be empty")
        if len(v) > 2000:
            raise ValueError("Message is too long (max 2000 characters)")
        return v.strip()


@app.get("/health")
def health_check():
    return {"status": "ok", "service": "mentis-core"}


@app.post("/chat")
async def chat_endpoint(request: Request, body: ChatRequest):
    # ── Extract and VERIFY token ──
    auth_header = request.headers.get("Authorization")
    if not auth_header or not auth_header.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Missing or invalid Authorization header")

    token = auth_header.split(" ", 1)[1]
    user_payload = get_user_from_token(token)  # Properly verified now!
    role = user_payload.get("role", "unknown")
    user_id = user_payload.get("sub", "unknown")

    # ── Rate limit check (before any LLM calls) ──
    rate_limiter.check_rate_limit(user_id)

    try:
        # ── Get conversation history ──
        history = get_conversation_history(user_id)

        # ── Step 1: Understand (LLM) ──
        understanding = understand_intent(body.message, role, conversation_history=history)
        target_tool = understanding.get("target_tool")

        # ── Step 2 & 3: Authorize & Act (Code — not LLM) ──
        if not target_tool or target_tool == "null":
            raw_result = {"status": "success", "message": "General conversation — no specific action taken."}
        else:
            raw_result = await authorize_and_act(target_tool, role, token, understanding.get("entities", {}))

        # ── Step 4: Respond (LLM) ──
        language = understanding.get("language", "English")
        final_response = generate_response(
            raw_result, body.message, role, language, conversation_history=history
        )

        # ── Record the request for rate limiting ──
        rate_limiter.record_request(user_id)

        # ── Save conversation turns ──
        save_conversation_turn(user_id, "user", body.message)
        save_conversation_turn(user_id, "assistant", final_response)

        # ── Build response ──
        remaining = rate_limiter.get_remaining(user_id)
        response_data = {
            "response": final_response,
            "language": language,
            "intent": understanding.get("intent"),
            "rate_limit": remaining,
        }

        # Only include debug info if DEBUG mode is explicitly enabled
        if DEBUG:
            response_data["debug_info"] = {
                "understanding": understanding,
                "raw_action_result": raw_result,
            }

        return response_data
        
    except Exception as e:
        import traceback
        error_message = str(e)
        logger.error(f"Chat processing error: {error_message}\n{traceback.format_exc()}")
        
        if "model" in error_message.lower() or "not found" in error_message.lower():
            return {
                "response": "Oops! It looks like you're trying to use 'openai/gpt-oss-120b', but your API key is for Groq, and Groq does not host this model! Please change the MODEL in 'llm.py' back to 'llama-3.3-70b-versatile' or provide an OpenRouter API key.",
                "language": "English",
                "rate_limit": {"requests": 100}
            }
            
        return {
            "response": f"I encountered an internal error: {error_message}",
            "language": "English",
            "rate_limit": {"requests": 100}
        }


@app.post("/chat/reset")
async def reset_conversation(request: Request):
    """Reset conversation history for the current user."""
    auth_header = request.headers.get("Authorization")
    if not auth_header or not auth_header.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Missing or invalid Authorization header")

    token = auth_header.split(" ", 1)[1]
    user_payload = get_user_from_token(token)
    user_id = user_payload.get("sub", "unknown")

    if user_id in conversation_store:
        del conversation_store[user_id]

    return {"message": "Conversation history has been reset."}
