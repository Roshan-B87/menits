import httpx
from typing import Optional

MOCK_API_URL = "http://localhost:8001"


async def resolve_student_name_to_id(student_name: str, token: str) -> Optional[str]:
    """
    Resolve a student name (e.g., 'Rahul') to a student_id (e.g., 'student_1')
    by searching the mock API.
    """
    if not student_name:
        return None

    headers = {"Authorization": f"Bearer {token}"}
    try:
        async with httpx.AsyncClient(timeout=10.0) as client:
            response = await client.get(
                f"{MOCK_API_URL}/students/search",
                headers=headers,
                params={"name": student_name}
            )
            if response.status_code == 200:
                data = response.json()
                results = data.get("results", [])
                if len(results) == 1:
                    return results[0]["student_id"]
                elif len(results) > 1:
                    # Multiple matches — return first exact match if available
                    for r in results:
                        if r["name"].lower() == student_name.lower():
                            return r["student_id"]
                    # Otherwise return first result
                    return results[0]["student_id"]
    except Exception:
        pass

    return None
