import os
from fastapi import FastAPI, Depends, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, field_validator
from typing import Optional
from dotenv import load_dotenv

load_dotenv()

# Use absolute imports for running with uvicorn
try:
    from mock_school_api.auth import create_access_token, verify_token, generate_escalation_id
    from mock_school_api.database import users, attendance_records, escalation_requests
except ImportError:
    from auth import create_access_token, verify_token, generate_escalation_id
    from database import users, attendance_records, escalation_requests

app = FastAPI(title="Mock School API")

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class LoginRequest(BaseModel):
    user_id: str

    @field_validator("user_id")
    @classmethod
    def validate_user_id(cls, v):
        if not v or len(v) > 50:
            raise ValueError("Invalid user_id")
        return v.strip()


class MarkAttendanceRequest(BaseModel):
    student_id: str
    status: str

    @field_validator("status")
    @classmethod
    def validate_status(cls, v):
        allowed = {"present", "absent", "late"}
        if v.lower() not in allowed:
            raise ValueError(f"Status must be one of: {', '.join(allowed)}")
        return v.capitalize()


class EscalationRequest(BaseModel):
    reason: str
    escalation_type: str = "teacher"  # "teacher" or "management"

    @field_validator("escalation_type")
    @classmethod
    def validate_escalation_type(cls, v):
        allowed = {"teacher", "management"}
        if v.lower() not in allowed:
            raise ValueError(f"escalation_type must be one of: {', '.join(allowed)}")
        return v.lower()


@app.get("/health")
def health_check():
    return {"status": "ok", "service": "mock-school-api"}


@app.post("/login")
def login(request: LoginRequest):
    user = users.get(request.user_id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")

    token = create_access_token({"sub": user["id"], "role": user["role"]})
    return {"access_token": token, "token_type": "bearer", "user": user}


@app.get("/attendance/me")
def get_my_attendance(token_payload: dict = Depends(verify_token)):
    user_id = token_payload.get("sub")
    role = token_payload.get("role")

    if role != "student":
        raise HTTPException(status_code=403, detail="Only students can view their own attendance")

    record = attendance_records.get(user_id, {"attendance_percentage": 0.0, "recent_status": []})
    student = users.get(user_id, {})
    return {
        "student_name": student.get("name", "Unknown"),
        "attendance_percentage": record["attendance_percentage"],
        "recent_status": record["recent_status"]
    }


@app.get("/attendance/child")
def get_child_attendance(token_payload: dict = Depends(verify_token)):
    user_id = token_payload.get("sub")
    role = token_payload.get("role")

    if role != "parent":
        raise HTTPException(status_code=403, detail="Only parents can view child attendance")

    parent = users.get(user_id)
    if not parent:
        raise HTTPException(status_code=404, detail="Parent record not found")

    child_id = parent.get("child_id")
    if not child_id:
        raise HTTPException(status_code=404, detail="No child linked to this parent")

    child = users.get(child_id, {})
    attendance = attendance_records.get(child_id, {"attendance_percentage": 0.0, "recent_status": []})
    return {
        "child_id": child_id,
        "child_name": child.get("name", "Unknown"),
        "attendance_percentage": attendance["attendance_percentage"],
        "recent_status": attendance["recent_status"]
    }


@app.get("/students/search")
def search_students(
    name: str = Query(..., min_length=1, max_length=100),
    token_payload: dict = Depends(verify_token)
):
    """Search students by name. Teachers can only see students in their classes."""
    role = token_payload.get("role")
    user_id = token_payload.get("sub")

    if role not in ("teacher", "principal"):
        raise HTTPException(status_code=403, detail="Only teachers and principals can search students")

    results = []
    teacher = users.get(user_id, {})
    teacher_classes = teacher.get("classes", [])

    for sid, student in users.items():
        if student.get("role") != "student":
            continue
        if name.lower() in student.get("name", "").lower():
            # Teachers can only see students in their own classes
            if role == "teacher" and student.get("class_id") not in teacher_classes:
                continue
            results.append({"student_id": sid, "name": student["name"], "class_id": student.get("class_id")})

    return {"results": results}


@app.post("/attendance/mark")
def mark_attendance(request: MarkAttendanceRequest, token_payload: dict = Depends(verify_token)):
    user_id = token_payload.get("sub")
    role = token_payload.get("role")

    if role != "teacher":
        raise HTTPException(status_code=403, detail="Only teachers can mark attendance")

    # Verify teacher has access to this student's class
    teacher = users.get(user_id, {})
    teacher_classes = teacher.get("classes", [])
    student = users.get(request.student_id)

    if not student:
        raise HTTPException(status_code=404, detail=f"Student '{request.student_id}' not found")

    if student.get("class_id") not in teacher_classes:
        raise HTTPException(
            status_code=403,
            detail=f"You do not teach {student.get('name', request.student_id)}'s class"
        )

    if request.student_id not in attendance_records:
        attendance_records[request.student_id] = {"attendance_percentage": 100.0, "recent_status": []}

    attendance_records[request.student_id]["recent_status"].append(request.status)
    return {
        "message": f"Successfully marked {request.status} for {student.get('name', request.student_id)}",
        "student_id": request.student_id,
        "student_name": student.get("name"),
        "status": request.status
    }


@app.get("/attendance/analytics")
def get_school_analytics(token_payload: dict = Depends(verify_token)):
    role = token_payload.get("role")
    if role != "principal":
        raise HTTPException(status_code=403, detail="Only principal can view analytics")

    # Calculate real analytics from seed data
    total_students = sum(1 for u in users.values() if u.get("role") == "student")
    percentages = [r["attendance_percentage"] for r in attendance_records.values()]
    overall = round(sum(percentages) / len(percentages), 1) if percentages else 0.0
    absent_today = sum(
        1 for r in attendance_records.values()
        if r["recent_status"] and r["recent_status"][-1] == "Absent"
    )

    return {
        "overall_attendance_percentage": overall,
        "absent_today": absent_today,
        "present_today": total_students - absent_today,
        "total_students": total_students
    }


@app.post("/escalate")
def request_escalation(request: EscalationRequest, token_payload: dict = Depends(verify_token)):
    user_id = token_payload.get("sub")
    escalation_id = generate_escalation_id()

    escalation = {
        "id": escalation_id,
        "user_id": user_id,
        "reason": request.reason,
        "escalation_type": request.escalation_type,
        "status": "submitted"
    }
    escalation_requests.append(escalation)

    target = "a teacher" if request.escalation_type == "teacher" else "school management"
    return {
        "message": f"Your request to speak with {target} has been submitted",
        "escalation_id": escalation_id,
        "escalation_type": request.escalation_type,
        "status": "submitted"
    }
