function StatCard({
  title,
  value,
  description,
  icon: Icon,
  variant = "default",
}) {
  return (
    <div className={`stat-card ${variant}`}>
      <div className="stat-card-top">
        <div>
          <span className="stat-title">{title}</span>
          <strong className="stat-value">{value}</strong>
        </div>

        {Icon && (
          <div className="stat-icon">
            <Icon size={22} />
          </div>
        )}
      </div>

      <p className="stat-description">
        {description}
      </p>
    </div>
  );
}

export default StatCard;