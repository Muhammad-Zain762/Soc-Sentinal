from sqlalchemy.orm import Session

from app.models.log import Log
from app.schemas.log import LogCreate


def create_log(
    db: Session,
    log_data: LogCreate,
) -> Log:
    log = Log(
        source=log_data.source,
        event_type=log_data.event_type,
        severity=log_data.severity,
        source_ip=log_data.source_ip,
        destination_ip=log_data.destination_ip,
        username=log_data.username,
        message=log_data.message,
        raw_data=log_data.raw_data,
    )

    db.add(log)
    db.commit()
    db.refresh(log)

    return log


def get_logs(
    db: Session,
    skip: int = 0,
    limit: int = 100,
) -> list[Log]:
    return (
        db.query(Log)
        .order_by(Log.created_at.desc())
        .offset(skip)
        .limit(limit)
        .all()
    )


def get_log_by_id(
    db: Session,
    log_id: int,
) -> Log | None:
    return (
        db.query(Log)
        .filter(Log.id == log_id)
        .first()
    )