from datetime import datetime

from pydantic import BaseModel, Field


class LogCreate(BaseModel):
    source: str = Field(
        min_length=2,
        max_length=100,
    )

    event_type: str = Field(
        min_length=2,
        max_length=100,
    )

    severity: str = "Low"

    source_ip: str | None = None

    destination_ip: str | None = None

    username: str | None = None

    message: str | None = None

    raw_data: str | None = None


class LogResponse(BaseModel):
    id: int
    source: str
    event_type: str
    severity: str
    source_ip: str | None
    destination_ip: str | None
    username: str | None
    message: str | None
    raw_data: str | None
    status: str
    created_at: datetime

    class Config:
        from_attributes = True