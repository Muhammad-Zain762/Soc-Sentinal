from fastapi import APIRouter

from app.api.v1.endpoints import (
    alerts,
    dashboard,
    health,
    incidents,
    iocs,
    logs,
    reports,
    users,
)
from app.auth.routes import router as auth_router


api_router = APIRouter()

api_router.include_router(auth_router)
api_router.include_router(health.router)
api_router.include_router(dashboard.router)
api_router.include_router(logs.router)
api_router.include_router(alerts.router)
api_router.include_router(incidents.router)
api_router.include_router(iocs.router)
api_router.include_router(reports.router)
api_router.include_router(users.router)