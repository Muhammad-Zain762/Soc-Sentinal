import { useEffect, useState } from "react";
import { Search, RefreshCw } from "lucide-react";

import api from "../services/api";
import StatusBadge from "../components/StatusBadge";


function Logs() {
  const [logs, setLogs] = useState([]);
  const [search, setSearch] = useState("");
  const [severity, setSeverity] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  const loadLogs = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/logs/");

      setLogs(response.data);
    } catch (err) {
      setError(
        err.response?.data?.detail ||
          "Unable to load security logs."
      );
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    loadLogs();
  }, []);


  const filteredLogs = logs.filter((log) => {
    const text = [
      log.source,
      log.event_type,
      log.source_ip,
      log.username,
      log.message,
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();

    const matchesSearch =
      text.includes(search.toLowerCase());

    const matchesSeverity =
      !severity ||
      log.severity.toLowerCase() ===
        severity.toLowerCase();

    return matchesSearch && matchesSeverity;
  });


  return (
    <div className="page">
      <div className="page-heading">
        <div>
          <h1>Security Logs</h1>

          <p>
            Monitor and analyze security events
            collected from your environment.
          </p>
        </div>

        <button
          className="secondary-button"
          onClick={loadLogs}
          disabled={loading}
        >
          <RefreshCw size={17} />
          {loading ? "Loading..." : "Refresh"}
        </button>
      </div>


      <div className="filter-bar">
        <div className="search-box">
          <Search size={18} />

          <input
            type="text"
            placeholder="Search logs..."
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


      {error && (
        <div className="login-error">
          {error}
        </div>
      )}


      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>Source</th>
              <th>Event</th>
              <th>Severity</th>
              <th>Source IP</th>
              <th>Username</th>
              <th>Time</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="6">
                  Loading logs...
                </td>
              </tr>
            ) : filteredLogs.length === 0 ? (
              <tr>
                <td colSpan="6">
                  No logs found.
                </td>
              </tr>
            ) : (
              filteredLogs.map((log) => (
                <tr key={log.id}>
                  <td>{log.source}</td>

                  <td>{log.event_type}</td>

                  <td>
                    <StatusBadge
                      status={log.severity}
                    />
                  </td>

                  <td>
                    {log.source_ip || "-"}
                  </td>

                  <td>
                    {log.username || "-"}
                  </td>

                  <td>
                    {new Date(
                      log.created_at
                    ).toLocaleString()}
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}


export default Logs;