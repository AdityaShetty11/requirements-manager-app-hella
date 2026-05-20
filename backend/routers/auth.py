from fastapi import APIRouter, HTTPException
import bcrypt
from jose import jwt
from datetime import datetime, timedelta, timezone

from database.connection import get_connection
from models.authModel import SignupRequest, LoginRequest
from database.config import JWT_SECRET, JWT_ALGORITHM, JWT_EXPIRE_MINUTES

router = APIRouter(prefix="/auth")


@router.post("/signup")
def signup(body: SignupRequest):
    conn = get_connection()
    cur = conn.cursor()
    try:
        cur.execute("SELECT id FROM auth.users WHERE email = %s", (body.email,))
        if cur.fetchone():
            raise HTTPException(status_code=400, detail="Email already registered")

        hashed = bcrypt.hashpw(body.password.encode(), bcrypt.gensalt()).decode()
        cur.execute(
            "INSERT INTO auth.users (email, password_hash) VALUES (%s, %s)",
            (body.email, hashed),
        )
        conn.commit()
    finally:
        cur.close()
        conn.close()

    return {"message": "User created successfully"}


@router.post("/login")
def login(body: LoginRequest):
    conn = get_connection()
    cur = conn.cursor()
    try:
        cur.execute("SELECT id, password_hash FROM auth.users WHERE email = %s", (body.email,))
        user = cur.fetchone()
    finally:
        cur.close()
        conn.close()

    if not user or not bcrypt.checkpw(body.password.encode(), user[1].encode()):
        raise HTTPException(status_code=401, detail="Invalid email or password")

    token = jwt.encode(
        {"sub": str(user[0]), "exp": datetime.now(timezone.utc) + timedelta(minutes=JWT_EXPIRE_MINUTES)},
        JWT_SECRET,
        algorithm=JWT_ALGORITHM,
    )

    return {"access_token": token}
