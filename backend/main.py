from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from database.config import ALLOWED_ORIGIN
from routers import auth, requirements

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=[ALLOWED_ORIGIN],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router)
app.include_router(requirements.router)
