from datetime import datetime

from pydantic import BaseModel, Field


class IOCCreate(BaseModel):
    type: str = Field(
        min_length=2,
        max_length=30,
    )

    value: str = Field(
        min_length=2,
        max_length=500,
    )

    severity: str = "Medium"

    description: str | None = None

    source: str | None = None


class IOCUpdate(BaseModel):
    severity: str | None = None
    description: str | None = None
    source: str | None = None
    is_active: bool | None = None


class IOCResponse(BaseModel):
    id: int
    type: str
    value: str
    severity: str
    description: str | None
    source: str | None
    is_active: bool
    created_at: datetime

    class Config:
        from_attributes = True