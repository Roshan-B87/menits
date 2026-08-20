# Seed data for the mock School ERP

users = {
    "student_1": {"id": "student_1", "role": "student", "name": "Rahul", "class_id": "class_10A"},
    "student_2": {"id": "student_2", "role": "student", "name": "Priya", "class_id": "class_10A"},
    "student_3": {"id": "student_3", "role": "student", "name": "Amit", "class_id": "class_10B"},
    "student_4": {"id": "student_4", "role": "student", "name": "Sneha", "class_id": "class_10B"},
    "student_5": {"id": "student_5", "role": "student", "name": "Vikram", "class_id": "class_10A"},
    "parent_1": {"id": "parent_1", "role": "parent", "name": "Rahul's Parent", "child_id": "student_1"},
    "parent_2": {"id": "parent_2", "role": "parent", "name": "Priya's Parent", "child_id": "student_2"},
    "teacher_1": {"id": "teacher_1", "role": "teacher", "name": "Mr. Sharma", "classes": ["class_10A", "class_10B"]},
    "teacher_2": {"id": "teacher_2", "role": "teacher", "name": "Ms. Verma", "classes": ["class_10A"]},
    "principal_1": {"id": "principal_1", "role": "principal", "name": "Principal Gupta"}
}

attendance_records = {
    "student_1": {"attendance_percentage": 91.2, "recent_status": ["Present", "Present", "Absent", "Present", "Present"]},
    "student_2": {"attendance_percentage": 95.0, "recent_status": ["Present", "Present", "Present", "Present", "Present"]},
    "student_3": {"attendance_percentage": 78.5, "recent_status": ["Absent", "Present", "Absent", "Present", "Absent"]},
    "student_4": {"attendance_percentage": 88.0, "recent_status": ["Present", "Absent", "Present", "Present", "Present"]},
    "student_5": {"attendance_percentage": 96.3, "recent_status": ["Present", "Present", "Present", "Present", "Present"]}
}

escalation_requests = []
