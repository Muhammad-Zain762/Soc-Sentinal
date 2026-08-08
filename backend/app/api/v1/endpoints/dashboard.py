from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.auth.dependencies import get_current_user
from app.db.session import get_db
from app.models import Alert, Incident, IOC, Log, User


router = APIRouter(
    prefix="/dashboard",
    tags=["Dashboard"],
)


@router.get("/")
def get_dashboard(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    total_logs = db.query(Log).count()

    total_alerts = db.query(Alert).count()

    open_alerts = (
        db.query(Alert)
        .filter(Alert.status == "Open")
        .count()
    )

    critical_alerts = (
        db.query(Alert)
        .filter(Alert.severity == "Critical")
        .count()
    )

    total_incidents = db.query(Incident).count()

    open_incidents = (
        db.query(Incident)
        .filter(
            Incident.status.in_(
                ["Open", "Investigating"]
            )
        )
        .count()
    )

    total_iocs = db.query(IOC).count()

    return {
        "total_logs": total_logs,
        "total_alerts": total_alerts,
        "open_alerts": open_alerts,
        "critical_alerts": critical_alerts,
        "total_incidents": total_incidents,
        "open_incidents": open_incidents,
        "total_iocs": total_iocs,
    }