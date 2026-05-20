from fastapi import APIRouter, Depends

from database.connection import get_connection
from utils import verify_token
from models.requirementModel import RequirementCreate, RequirementResponse

router = APIRouter(prefix="/requirements")


def row_to_requirement(row) -> RequirementResponse:
    return RequirementResponse(
        id=row[0],
        title=row[1],
        description=row[2],
        status=row[3],
        created_at=row[4],
    )


@router.get("", response_model=list[RequirementResponse], dependencies=[Depends(verify_token)])
def get_requirements():
    conn = get_connection()
    cur = conn.cursor()
    try:
        cur.execute("SELECT id, title, description, status, created_at FROM app.requirements ORDER BY id ASC")
        rows = cur.fetchall()
    finally:
        cur.close()
        conn.close()

    return [row_to_requirement(row) for row in rows]


@router.post("", response_model=RequirementResponse, dependencies=[Depends(verify_token)])
def create_requirement(body: RequirementCreate):
    conn = get_connection()
    cur = conn.cursor()
    try:
        cur.execute(
            "INSERT INTO app.requirements (title, description, status) VALUES (%s, %s, %s) RETURNING id, title, description, status, created_at",
            (body.title, body.description, body.status.value),
        )
        row = cur.fetchone()
        conn.commit()
    finally:
        cur.close()
        conn.close()

    return row_to_requirement(row)
