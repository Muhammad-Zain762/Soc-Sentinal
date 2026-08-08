from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.auth.dependencies import get_current_user
from app.db.session import get_db
from app.models import Alert, Incident, IOC, Log, User


router = APIRouter(
    prefix="/reports",
    tags=["Reports"],
)


@router.get("/summary")
def get_summary_report(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return {
        "logs": db.query(Log).count(),
        "alerts": db.query(Alert).count(),
        "incidents": db.query(Incident).count(),
        "iocs": db.query(IOC).count(),
        "open_alerts": (
            db.query(Alert)
            .filter(Alert.status == "Open")
            .count()
        ),
        "open_incidents": (
            db.query(Incident)
            .filter(
                Incident.status.in_(
                    ["Open", "Investigating"]
                )
            )
            .count()
        ),
    }