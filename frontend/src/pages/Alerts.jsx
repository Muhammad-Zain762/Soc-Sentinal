import { useEffect, useMemo, useState } from "react";
import {
  RefreshCw,
  Search,
  ShieldAlert,
} from "lucide-react";

import api from "../services/api";
import StatusBadge from "../components/StatusBadge";


function Alerts() {
  const [alerts, setAlerts] = useState([]);
  const [search, setSearch] = useState("");
  const [severity, setSeverity] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  const loadAlerts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/alerts/");

      setAlerts(response.data);
    } catch (requestError) {
      setError(
        requestError.response?.data?.detail ||
          "Unable to load alerts."
      );
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    loadAlerts();
  }, []);


  const filteredAlerts = useMemo(() => {
    const query = search.trim().toLowerCase();

    return alerts.filter((alert) => {
      const searchableText = [
        alert.title,
        alert.description,
        alert.source,
        alert.severity,
        alert.status,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        !query ||
        searchableText.includes(query);

      const matchesSeverity =
        !severity ||
        alert.severity.toLowerCase() ===
          severity.toLowerCase();

      return matchesSearch && matchesSeverity;
    });
  }, [alerts, search, severity]);


  return (
    <div className="page">
      <div className="page-heading">
        <div>
          <h1>Security Alerts</h1>

          <p>
            Review and investigate detected security
            threats.
          </p>
        </div>

        <button
          type="button"
          className="secondary-button"
          onClick={loadAlerts}
          disabled={loading}
        >
          <RefreshCw size={17} />
          {loading ? "Loading..." : "Refresh"}
        </button>
      </div>


      {error && (
        <div className="login-error">
          {error}
        </div>
      )}


      <div className="filter-bar">
        <div className="search-box">
          <Search size={18} />

          <input
            type="search"
            placeholder="Search alerts..."
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
          />
        </div>


        <select
          value={severity}
          onChange={(event) =>
            setSeverity(event.target.value)
          }
        >
          <option value="">
            All Severities
          </option>

          <option value="Critical">
            Critical
          </option>

          <option value="High">
            High
          </option>

          <option value="Medium">
            Medium
          </option>

          <option value="Low">
            Low
          </option>
        </select>
      </div>


      <div className="alert-cards">
        {loading ? (
          <div className="alert-card">
            Loading alerts...
          </div>
        ) : filteredAlerts.length === 0 ? (
          <div className="alert-card">
            No alerts found.
          </div>
        ) : (
          filteredAlerts.map((alert) => (
            <div
              className="alert-card"
              key={alert.id}
            >
              <div className="alert-icon">
                <ShieldAlert size={22} />
              </div>

              <div className="alert-content">
                <h3>{alert.title}</h3>

                <p>{alert.source}</p>

                {alert.description && (
                  <p>{alert.description}</p>
                )}

                <div className="alert-meta">
                  <StatusBadge
                    status={alert.severity}
                  />

                  <StatusBadge
                    status={alert.status}
                  />
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}


export default Alerts;