import httpx
from typing import Optional

try:
    from resolvers import resolve_student_name_to_id
except ImportError:
    from .resolvers import resolve_student_name_to_id

MOCK_API_URL = "http://localhost:8001"


async def call_mock_api(method: str, endpoint: str, token: str, json_data: dict = None) -> dict:
    """Make an authenticated request to the mock school API."""
    headers = {"Authorization": f"Bearer {token}"}
    try:
        async with httpx.AsyncClient(timeout=10.0) as client:
            if method == "GET":
                response = await client.get(f"{MOCK_API_URL}{endpoint}", headers=headers)
            elif method == "POST":
                response = await client.post(f"{MOCK_API_URL}{endpoint}", headers=headers, json=json_data)
            else:
                return {"error": True, "detail": f"Unsupported HTTP method: {method}"}

            if response.status_code >= 400:
                detail = "API Error"
                try:
                    detail = response.json().get("detail", detail)
                except Exception:
                    pass
                return {"error": True, "detail": detail}
            return response.json()
    except httpx.TimeoutException:
        return {"error": True, "detail": "The school system is temporarily unavailable. Please try again."}
    except httpx.ConnectError:
        return {"error": True, "detail": "Unable to connect to the school system. Please try again later."}
    except Exception as e:
        return {"error": True, "detail": f"An unexpected error occurred: {str(e)}"}


async def authorize_and_act(target_tool: str, role: str, token: str, entities: dict) -> dict:
    """
    Step 2 & 3: Authorize (Code) & Act (Code)
    Validates permissions at the application layer before calling the mock API.
    Authorization is enforced here in code, NOT by the LLM.
    """

    # ── Student: View own attendance ──
    if target_tool == "get_my_attendance":
        if role != "student":
            return {"error": True, "detail": "Unauthorized: Only students can view their own attendance."}
        return await call_mock_api("GET", "/attendance/me", token)

    # ── Parent: View child attendance ──
    elif target_tool == "get_child_attendance":
        if role != "parent":
            return {"error": True, "detail": "Unauthorized: Only parents can view child attendance."}
        return await call_mock_api("GET", "/attendance/child", token)

    # ── Teacher: Mark attendance ──
    elif target_tool == "mark_attendance":
        if role != "teacher":
            return {"error": True, "detail": "Unauthorized: Only teachers can mark attendance."}

        student_id = entities.get("student_id")
        student_name = entities.get("student_name")
        status = entities.get("status")

        # If we got a name but no ID, resolve it
        if not student_id and student_name:
            student_id = await resolve_student_name_to_id(student_name, token)
            if not student_id:
                return {
                    "error": True,
                    "detail": f"Could not find a student named '{student_name}'. Please check the name and try again."
                }

        if not student_id:
            return {"error": True, "detail": "Missing student name or ID. Please specify which student."}
        if not status:
            return {"error": True, "detail": "Missing attendance status. Please specify 'present', 'absent', or 'late'."}

        return await call_mock_api("POST", "/attendance/mark", token, {
            "student_id": student_id,
            "status": status
        })

    # ── Principal: View analytics ──
    elif target_tool == "get_school_analytics":
        if role != "principal":
            return {"error": True, "detail": "Unauthorized: Only the principal can view school analytics."}
        return await call_mock_api("GET", "/attendance/analytics", token)

    # ── Any role: Request escalation ──
    elif target_tool == "request_escalation":
        reason = entities.get("reason", "User requested to speak with a human.")
        escalation_type = entities.get("escalation_type", "teacher")

        if escalation_type not in ("teacher", "management"):
            escalation_type = "teacher"

        return await call_mock_api("POST", "/escalate", token, {
            "reason": reason,
            "escalation_type": escalation_type
        })

    # ── Unknown tool ──
    else:
        return {"error": True, "detail": f"Unknown action requested: {target_tool}"}
