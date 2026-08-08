from sqlalchemy.orm import Session

from app.models.alert import Alert
from app.models.log import Log


HIGH_RISK_EVENTS = {
    "brute_force",
    "multiple_failed_logins",
    "malware_detected",
    "suspicious_network_activity",
    "unauthorized_access",
    "privilege_escalation",
}


def analyze_log(
    db: Session,
    log: Log,
) -> Alert | None:

    event = (
        log.event_type
        .strip()
        .lower()
        .replace(" ", "_")
        .replace("-", "_")
    )

    severity = log.severity.strip().lower()

    is_threat = (
        event in HIGH_RISK_EVENTS
        or severity in {"critical", "high"}
    )

    if not is_threat:
        return None

    alert = Alert(
        title=generate_alert_title(log),
        description=generate_alert_description(log),
        severity=normalize_severity(log.severity),
        status="Open",
        source=log.source,
        log_id=log.id,
    )

    db.add(alert)
    db.commit()
    db.refresh(alert)

    return alert


def generate_alert_title(log: Log) -> str:
    return f"Suspicious Activity: {log.event_type}"


def generate_alert_description(log: Log) -> str:
    parts = [
        f"Security event detected from {log.source}."
    ]

    if log.source_ip:
        parts.append(
            f"Source IP: {log.source_ip}."
        )

    if log.destination_ip:
        parts.append(
            f"Destination IP: {log.destination_ip}."
        )

    if log.username:
        parts.append(
            f"Username: {log.username}."
        )

    if log.message:
        parts.append(
            f"Message: {log.message}"
        )

    return " ".join(parts)


def normalize_severity(severity: str) -> str:
    value = severity.strip().lower()

    mapping = {
        "critical": "Critical",
        "high": "High",
        "medium": "Medium",
        "low": "Low",
    }

    return mapping.get(value, "Medium")