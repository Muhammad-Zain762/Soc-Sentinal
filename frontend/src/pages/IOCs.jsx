import { useEffect, useMemo, useState } from "react";
import {
  RefreshCw,
  Search,
} from "lucide-react";

import api from "../services/api";
import StatusBadge from "../components/StatusBadge";


function IOCs() {
  const [iocs, setIOCs] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  const loadIOCs = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/iocs/");

      setIOCs(response.data);
    } catch (requestError) {
      setError(
        requestError.response?.data?.detail ||
          "Unable to load indicators."
      );
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    loadIOCs();
  }, []);


  const filteredIOCs = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) {
      return iocs;
    }

    return iocs.filter((ioc) =>
      [
        ioc.type,
        ioc.value,
        ioc.severity,
        ioc.description,
        ioc.source,
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(query)
    );
  }, [iocs, search]);


  return (
    <div className="page">
      <div className="page-heading">
        <div>
          <h1>Indicators of Compromise</h1>

          <p>
            Track malicious IPs, domains, hashes and
            other indicators.
          </p>
        </div>

        <button
          type="button"
          className="secondary-button"
          onClick={loadIOCs}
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
            placeholder="Search indicators..."
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
          />
        </div>
      </div>


      <div className="table-card">
        <table>
          <thead>
            <tr>
              <th>Type</th>
              <th>Value</th>
              <th>Severity</th>
              <th>Source</th>
              <th>Status</th>
              <th>Description</th>
            </tr>
          </thead>

          <tbody>
            {loading ? (
              <tr>
                <td colSpan="6">
                  Loading indicators...
                </td>
              </tr>
            ) : filteredIOCs.length === 0 ? (
              <tr>
                <td colSpan="6">
                  No indicators found.
                </td>
              </tr>
            ) : (
              filteredIOCs.map((ioc) => (
                <tr key={ioc.id}>
                  <td>{ioc.type}</td>

                  <td className="mono">
                    {ioc.value}
                  </td>

                  <td>
                    <StatusBadge
                      status={ioc.severity}
                    />
                  </td>

                  <td>
                    {ioc.source || "-"}
                  </td>

                  <td>
                    <StatusBadge
                      status={
                        ioc.is_active
                          ? "Online"
                          : "Resolved"
                      }
                    />
                  </td>

                  <td>
                    {ioc.description || "-"}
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


export default IOCs;