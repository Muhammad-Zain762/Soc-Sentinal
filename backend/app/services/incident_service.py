from sqlalchemy.orm import Session

from app.models.incident import Incident
from app.schemas.incident import (
    IncidentCreate,
    IncidentUpdate,
)


def generate_incident_number(
    db: Session,
) -> str:

    latest = (
        db.query(Incident)
        .order_by(Incident.id.desc())
        .first()
    )

    if not latest:
        number = 1
    else:
        number = latest.id + 1

    return f"INC-{number:04d}"


def create_incident(
    db: Session,
    incident_data: IncidentCreate,
) -> Incident:

    incident = Incident(
        incident_number=generate_incident_number(db),
        title=incident_data.title,
        description=incident_data.description,
        severity=incident_data.severity,
        alert_id=incident_data.alert_id,
        assigned_to=incident_data.assigned_to,
    )

    db.add(incident)
    db.commit()
    db.refresh(incident)

    return incident


def get_incidents(
    db: Session,
    skip: int = 0,
    limit: int = 100,
):
    return (
        db.query(Incident)
        .order_by(
            Incident.created_at.desc()
        )
        .offset(skip)
        .limit(limit)
        .all()
    )


def get_incident_by_id(
    db: Session,
    incident_id: int,
):
    return (
        db.query(Incident)
        .filter(
            Incident.id == incident_id
        )
        .first()
    )


def update_incident(
    db: Session,
    incident: Incident,
    incident_data: IncidentUpdate,
) -> Incident:

    update_data = incident_data.model_dump(
        exclude_unset=True
    )

    for field, value in update_data.items():
        setattr(incident, field, value)

    db.commit()
    db.refresh(incident)

    return incident