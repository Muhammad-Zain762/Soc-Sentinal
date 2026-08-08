from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.schemas.log import LogCreate, LogResponse
from app.services.log_service import (
    create_log,
    get_log_by_id,
    get_logs,
)


router = APIRouter(
    prefix="/logs",
    tags=["Logs"],
)


@router.post(
    "/",
    response_model=LogResponse,
)
def create_new_log(
    data: LogCreate,
    db: Session = Depends(get_db),
):
    return create_log(db, data)


@router.get(
    "/",
    response_model=list[LogResponse],
)
def read_logs(
    db: Session = Depends(get_db),
):
    return get_logs(db)


@router.get(
    "/{log_id}",
    response_model=LogResponse,
)
def read_log(
    log_id: int,
    db: Session = Depends(get_db),
):
    log = get_log_by_id(
        db,
        log_id,
    )

    if log is None:
        raise HTTPException(
            status_code=404,
            detail="Log not found",
        )

    return log