import { useEffect, useMemo, useState } from "react";
import {
  RefreshCw,
  Search,
  Siren,
} from "lucide-react";

import api from "../services/api";
import StatusBadge from "../components/StatusBadge";


function Incidents() {
  const [incidents, setIncidents] = useState([]);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  const loadIncidents = async () => {
    try {
      setLoading(true);
      setError("");

      const response =
        await api.get("/incidents/");

      setIncidents(response.data);
    } catch (requestError) {
      setError(
        requestError.response?.data?.detail ||
          "Unable to load incidents."
      );
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    loadIncidents();
  }, []);


  const filteredIncidents = useMemo(() => {
    const query = search.trim().toLowerCase();

    return incidents.filter((incident) => {
      const searchableText = [
        incident.incident_number,
        incident.title,
        incident.description,
        incident.severity,
        incident.status,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        !query ||
        searchableText.includes(query);

      const matchesStatus =
        !status ||
        incident.status.toLowerCase() ===
          status.toLowerCase();

      return matchesSearch && matchesStatus;
    });
  }, [incidents, search, status]);


  return (
    <div className="page">
      <div className="page-heading">
        <div>
          <h1>Security Incidents</h1>

          <p>
            Investigate and manage active security
            incidents.
          </p>
        </div>

        <button
          type="button"
          className="secondary-button"
          onClick={loadIncidents}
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
            placeholder="Search incidents..."
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
          />
        </div>


        <select
          value={status}
          onChange={(event) =>
            setStatus(event.target.value)
          }
        >
          <option value="">
            All Statuses
          </option>

          <option value="Open">
            Open
          </option>

          <option value="Investigating">
            Investigating
          </option>

          <option value="Resolved">
            Resolved
          </option>
        </select>
      </div>


      <div className="incident-list">
        {loading ? (
          <div className="incident-card">
            Loading incidents...
          </div>
        ) : filteredIncidents.length === 0 ? (
          <div className="incident-card">
            No incidents found.
          </div>
        ) : (
          filteredIncidents.map((incident) => (
            <div
              className="incident-card"
              key={incident.id}
            >
              <div className="incident-icon">
                <Siren size={22} />
              </div>

              <div className="incident-main">
                <div className="incident-title">
                  <span>
                    {incident.incident_number}
                  </span>

                  <h3>
                    {incident.title}
                  </h3>
                </div>

                <p>
                  Created{" "}
                  {new Date(
                    incident.created_at
                  ).toLocaleString()}
                </p>
              </div>

              <StatusBadge
                status={incident.severity}
              />

              <StatusBadge
                status={incident.status}
              />
            </div>
          ))
        )}
      </div>
    </div>
  );
}


export default Incidents;