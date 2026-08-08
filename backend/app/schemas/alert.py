from datetime import datetime

from pydantic import BaseModel


class AlertCreate(BaseModel):
    title: str
    description: str | None = None
    severity: str = "Medium"
    source: str
    log_id: int | None = None


class AlertUpdate(BaseModel):
    status: str | None = None
    severity: str | None = None
    description: str | None = None


class AlertResponse(BaseModel):
    id: int
    title: str
    description: str | None
    severity: str
    status: str
    source: str
    log_id: int | None
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True