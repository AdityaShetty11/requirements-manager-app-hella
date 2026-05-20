from pydantic import BaseModel
from enum import Enum
from typing import Optional
from datetime import datetime


class RequirementStatus(str, Enum):
    open = "open"
    processed = "processed"
    obsolete = "obsolete"


class RequirementCreate(BaseModel):
    title: str
    description: Optional[str] = None
    status: RequirementStatus = RequirementStatus.open


class RequirementResponse(BaseModel):
    id: int
    title: str
    description: Optional[str] = None
    status: RequirementStatus
    created_at: datetime
