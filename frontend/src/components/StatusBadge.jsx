function StatusBadge({ status }) {
  const normalizedStatus = status?.toLowerCase() || "unknown";

  return (
    <span className={`status-badge ${normalizedStatus}`}>
      {status || "Unknown"}
    </span>
  );
}

export default StatusBadge;