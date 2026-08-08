from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.schemas.alert import (
    AlertCreate,
    AlertResponse,
    AlertUpdate,
)
from app.services.alert_service import (
    create_alert,
    get_alert_by_id,
    get_alerts,
    update_alert,
)


router = APIRouter(
    prefix="/alerts",
    tags=["Alerts"],
)


@router.post(
    "/",
    response_model=AlertResponse,
)
def create_new_alert(
    data: AlertCreate,
    db: Session = Depends(get_db),
):
    return create_alert(db, data)


@router.get(
    "/",
    response_model=list[AlertResponse],
)
def read_alerts(
    db: Session = Depends(get_db),
):
    return get_alerts(db)


@router.get(
    "/{alert_id}",
    response_model=AlertResponse,
)
def read_alert(
    alert_id: int,
    db: Session = Depends(get_db),
):
    alert = get_alert_by_id(db, alert_id)

    if alert is None:
        raise HTTPException(
            status_code=404,
            detail="Alert not found",
        )

    return alert


@router.patch(
    "/{alert_id}",
    response_model=AlertResponse,
)
def edit_alert(
    alert_id: int,
    data: AlertUpdate,
    db: Session = Depends(get_db),
):
    alert = get_alert_by_id(db, alert_id)

    if alert is None:
        raise HTTPException(
            status_code=404,
            detail="Alert not found",
        )

    return update_alert(db, alert, data)