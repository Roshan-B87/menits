# Mentis — Human-Like School Assistant

**Mentis** is an intelligent, multi-persona, multi-lingual AI school assistant designed to bridge communication across school ERP systems. It enables **Students**, **Parents**, **Teachers**, and **School Management/Principals** to interact seamlessly with school services through natural language, providing role-based insights, automated task execution, and real-time support.

---

## 🏗️ Architecture Overview

Mentis follows a robust, secure **4-step processing pipeline** separating natural language understanding from deterministic business logic and authorization:

```
[ User Input ] 
      │
      ▼
1. UNDERSTAND (LLM - NLU Engine)
   • Parses user intent, extracts entities/parameters
   • Identifies target tool & detects language
      │
      ▼
2. AUTHORIZE (Code - RBAC Layer)
   • Strictly verifies user role & permissions from JWT token
   • Non-negotiable programmatic access control (prevents prompt injection overrides)
      │
      ▼
3. ACT (Code - Tool Execution & Mock ERP Integration)
   • Executes deterministic actions and API calls (fetch attendance, mark records, escalate)
   • Resolves names to IDs and interacts with school backend services
      │
      ▼
4. RESPOND (LLM - Persona Generation)
   • Formats API output into a natural, empathetic response
   • Applies role-specific persona tone in the detected/requested language
      │
      ▼
[ User Output ]
```

---

## 📁 Repository Structure

```
mentis-school-assistant/
├── 01-student-portal/        # Student portal frontend / interface
│   └── README.md
├── 02-parent-portal/         # Parent portal frontend / interface
│   └── README.md
├── 03-management-portal/     # School Management / Principal dashboard
│   └── README.md
├── 04-staff-portal/          # Teacher & Staff portal interface
│   └── README.md
├── 05-mentis/                # Core AI Assistant Service (FastAPI + Groq)
│   ├── __init__.py
│   ├── main.py               # AI Service entry point & /chat endpoint
│   ├── llm.py                # LLM integration (Groq LLaMA 3.3 70B) for NLU & Persona
│   ├── tools.py              # Tool execution, RBAC authorization, and API client
│   ├── resolvers.py          # Entity resolution (e.g., student name -> ID)
│   └── requirements.txt      # AI service Python dependencies
├── mock-school-api/          # Simulated School ERP Backend (FastAPI + JWT)
│   ├── __init__.py
│   ├── main.py               # School ERP endpoints (auth, attendance, analytics, escalation)
│   ├── auth.py               # JWT token generation & role validation
│   ├── database.py           # In-memory mock database & seed records
│   └── requirements.txt      # Mock API Python dependencies
├── .env.example              # Environment variables template
├── .gitignore                # Git ignore rules
└── README.md                 # Project documentation
```

---

## 👥 Supported User Roles

| Role | Persona & Tone | Capabilities |
| :--- | :--- | :--- |
| **Student** | Friendly and supportive Academic Assistant | View personal attendance percentage, check recent attendance records, ask academic queries. |
| **Parent** | Caring and patient Parent Support Assistant | Monitor linked child's attendance and academic progress, request human teacher/management escalation. |
| **Teacher** | Professional Teaching Assistant | Mark student attendance (Present, Absent, Late), search students across assigned classes. |
| **Principal / Admin** | Professional Management Assistant | View school-wide attendance analytics, overall student attendance metrics, and daily absentee counts. |

---

## ✨ Features

- 💬 **Conversational Chat**: Natural conversational interface tailored to each role's persona.
- 🎙️ **Voice & Avatar Ready**: Modular design prepared for voice-in/voice-out and animated avatar integrations.
- 🌐 **Multi-Language Support**: Seamless cross-lingual understanding and response generation across 11 Indian and global languages.
- 🚨 **Human Escalation System**: Automated escalation ticketing for inquiries requiring human intervention (teacher or school management).
- 🛡️ **Zero-Trust Security**: Multi-tier security enforcement preventing unauthorized data access or privilege escalation.

---

## 🌐 Supported Languages

Mentis natively detects and communicates in:
- **English**
- **Hindi (हिंदी)**
- **Tamil (தமிழ்)**
- **Telugu (తెలుగు)**
- **Marathi (मराठी)**
- **Bengali (বাংলা)**
- **Gujarati (ગુજરાતી)**
- **Punjabi (ਪੰਜਾਬੀ)**
- **Kannada (ಕನ್ನಡ)**
- **Malayalam (മലയാളം)**
- **Urdu (اردو)**

---

## 🔒 Security Features

- **JWT Authentication**: Secure Bearer token authentication required for all ERP operations and AI chat sessions.
- **Strict Role-Based Access Control (RBAC)**: Authorization checks are performed programmatically in code (`tools.py` and API routes) rather than relying on LLM decisions.
- **Class Isolation**: Teachers can only access and modify attendance for students within their assigned classes.
- **Prompt Injection Defense**: Guardrails in system prompts and programmatic verification layers ensure malicious user instructions cannot override authorization policies.
- **Data Protection & Sanitization**: Error messages and user responses are sanitized to prevent internal stack traces, API keys, or raw system debug data leakage to end-users.

---

## 📡 API Endpoints Documentation

### Mock School API (`http://localhost:8001`)

| Method | Endpoint | Auth Required | Allowed Roles | Description |
| :--- | :--- | :--- | :--- | :--- |
| `GET` | `/health` | No | Any | Health check endpoint |
| `POST` | `/login` | No | Any | Authenticate with `user_id` and receive JWT token |
| `GET` | `/attendance/me` | Yes (JWT) | `student` | Get authenticated student's attendance records |
| `GET` | `/attendance/child` | Yes (JWT) | `parent` | Get linked child's attendance records |
| `GET` | `/students/search` | Yes (JWT) | `teacher`, `principal` | Search students by name (scoped by teacher's classes) |
| `POST` | `/attendance/mark` | Yes (JWT) | `teacher` | Mark attendance status (`Present`, `Absent`, `Late`) |
| `GET` | `/attendance/analytics`| Yes (JWT) | `principal` | School-wide attendance analytics |
| `POST` | `/escalate` | Yes (JWT) | Any | Submit human escalation request (`teacher` or `management`) |

### Mentis Core Service (`http://localhost:8000`)

| Method | Endpoint | Auth Required | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/chat` | Yes (JWT) | Process natural language chat queries via the 4-step pipeline |

---

## 🛠️ Tech Stack

- **Backend Framework**: Python 3.10+, [FastAPI](https://fastapi.tiangolo.com/), [Uvicorn](https://www.uvicorn.org/)
- **AI & LLM Engine**: [Groq Cloud](https://groq.com/) with **LLaMA 3.3 70B Versatile**
- **Authentication & Security**: [PyJWT](https://pyjwt.readthedocs.io/)
- **HTTP Client**: [HTTPX](https://www.python-httpx.org/) (Async)
- **Validation**: [Pydantic v2](https://docs.pydantic.dev/)

---

## 🚀 Setup & Installation Instructions

### Prerequisites
- Python 3.10 or higher installed
- A valid [Groq API Key](https://console.groq.com/)

### 1. Clone the Repository
```bash
git clone https://github.com/your-org/mentis-school-assistant.git
cd mentis-school-assistant
```

### 2. Create and Activate a Virtual Environment
```bash
# Windows
python -m venv venv
venv\Scripts\activate

# macOS / Linux
python3 -m venv venv
source venv/bin/activate
```

### 3. Install Dependencies
```bash
# Install Mock School API dependencies
pip install -r mock-school-api/requirements.txt

# Install Mentis Service dependencies
pip install -r 05-mentis/requirements.txt
```

### 4. Configure Environment Variables
Copy the `.env.example` file to `05-mentis/.env` and update with your API credentials:
```bash
cp .env.example 05-mentis/.env
```
Edit `05-mentis/.env`:
```ini
GROQ_API_KEY=gsk_your_actual_groq_api_key
MOCK_API_SECRET_KEY=mock-school-secret-key-Mentis-2026
DEBUG=false
```

### 5. Start the Mock School API
In your first terminal window:
```bash
cd mock-school-api
uvicorn main:app --port 8001 --reload
```
The Mock API will be running at `http://localhost:8001` (Docs at `http://localhost:8001/docs`).

### 6. Start Mentis Assistant Service
In your second terminal window (with virtual environment active):
```bash
cd 05-mentis
uvicorn main:app --port 8000 --reload
```
The AI service will be running at `http://localhost:8000` (Docs at `http://localhost:8000/docs`).

---

## 🧪 Quick Test / Demonstration

1. **Login as a student**:
   ```bash
   curl -X POST "http://localhost:8001/login" -H "Content-Type: application/json" -d "{\"user_id\": \"std_001\"}"
   ```
2. **Send a Chat Request to Mentis**:
   ```bash
   curl -X POST "http://localhost:8000/chat" \
     -H "Content-Type: application/json" \
     -H "Authorization: Bearer <TOKEN_FROM_STEP_1>" \
     -d "{\"message\": \"What is my attendance record?\"}"
   ```
