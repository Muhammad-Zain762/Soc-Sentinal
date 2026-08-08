from sqlalchemy.orm import Session

from app.models.alert import Alert
from app.schemas.alert import (
    AlertCreate,
    AlertUpdate,
)


def create_alert(
    db: Session,
    alert_data: AlertCreate,
) -> Alert:

    alert = Alert(
        title=alert_data.title,
        description=alert_data.description,
        severity=alert_data.severity,
        source=alert_data.source,
        log_id=alert_data.log_id,
    )

    db.add(alert)
    db.commit()
    db.refresh(alert)

    return alert


def get_alerts(
    db: Session,
    skip: int = 0,
    limit: int = 100,
):
    return (
        db.query(Alert)
        .order_by(Alert.created_at.desc())
        .offset(skip)
        .limit(limit)
        .all()
    )


def get_alert_by_id(
    db: Session,
    alert_id: int,
):
    return (
        db.query(Alert)
        .filter(Alert.id == alert_id)
        .first()
    )


def update_alert(
    db: Session,
    alert: Alert,
    alert_data: AlertUpdate,
) -> Alert:

    update_data = alert_data.model_dump(
        exclude_unset=True
    )

    for field, value in update_data.items():
        setattr(alert, field, value)

    db.commit()
    db.refresh(alert)

    return alert