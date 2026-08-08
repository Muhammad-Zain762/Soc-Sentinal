from datetime import datetime

from pydantic import BaseModel, Field


class IncidentCreate(BaseModel):
    title: str = Field(
        min_length=3,
        max_length=255,
    )

    description: str | None = None

    severity: str = "Medium"

    alert_id: int | None = None

    assigned_to: int | None = None


class IncidentUpdate(BaseModel):
    status: str | None = None
    severity: str | None = None
    description: str | None = None
    assigned_to: int | None = None


class IncidentResponse(BaseModel):
    id: int
    incident_number: str
    title: str
    description: str | None
    severity: str
    status: str
    alert_id: int | None
    assigned_to: int | None
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True