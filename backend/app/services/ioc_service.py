from sqlalchemy.orm import Session

from app.models.ioc import IOC
from app.schemas.ioc import (
    IOCCreate,
    IOCUpdate,
)


def create_ioc(
    db: Session,
    ioc_data: IOCCreate,
) -> IOC:

    ioc = IOC(
        type=ioc_data.type,
        value=ioc_data.value,
        severity=ioc_data.severity,
        description=ioc_data.description,
        source=ioc_data.source,
    )

    db.add(ioc)
    db.commit()
    db.refresh(ioc)

    return ioc


def get_iocs(
    db: Session,
    skip: int = 0,
    limit: int = 100,
):
    return (
        db.query(IOC)
        .order_by(IOC.created_at.desc())
        .offset(skip)
        .limit(limit)
        .all()
    )


def get_ioc_by_id(
    db: Session,
    ioc_id: int,
):
    return (
        db.query(IOC)
        .filter(IOC.id == ioc_id)
        .first()
    )


def get_ioc_by_value(
    db: Session,
    value: str,
):
    return (
        db.query(IOC)
        .filter(IOC.value == value)
        .first()
    )


def update_ioc(
    db: Session,
    ioc: IOC,
    ioc_data: IOCUpdate,
) -> IOC:

    update_data = ioc_data.model_dump(
        exclude_unset=True
    )

    for field, value in update_data.items():
        setattr(ioc, field, value)

    db.commit()
    db.refresh(ioc)

    return ioc