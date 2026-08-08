from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.schemas.ioc import (
    IOCCreate,
    IOCResponse,
    IOCUpdate,
)
from app.services.ioc_service import (
    create_ioc,
    get_ioc_by_id,
    get_ioc_by_value,
    get_iocs,
    update_ioc,
)


router = APIRouter(
    prefix="/iocs",
    tags=["IOCs"],
)


@router.post(
    "/",
    response_model=IOCResponse,
)
def create_new_ioc(
    data: IOCCreate,
    db: Session = Depends(get_db),
):
    existing = get_ioc_by_value(
        db,
        data.value,
    )

    if existing is not None:
        raise HTTPException(
            status_code=400,
            detail="IOC value already exists",
        )

    return create_ioc(db, data)


@router.get(
    "/",
    response_model=list[IOCResponse],
)
def read_iocs(
    db: Session = Depends(get_db),
):
    return get_iocs(db)


@router.get(
    "/{ioc_id}",
    response_model=IOCResponse,
)
def read_ioc(
    ioc_id: int,
    db: Session = Depends(get_db),
):
    ioc = get_ioc_by_id(db, ioc_id)

    if ioc is None:
        raise HTTPException(
            status_code=404,
            detail="IOC not found",
        )

    return ioc


@router.patch(
    "/{ioc_id}",
    response_model=IOCResponse,
)
def edit_ioc(
    ioc_id: int,
    data: IOCUpdate,
    db: Session = Depends(get_db),
):
    ioc = get_ioc_by_id(db, ioc_id)

    if ioc is None:
        raise HTTPException(
            status_code=404,
            detail="IOC not found",
        )

    return update_ioc(
        db,
        ioc,
        data,
    )