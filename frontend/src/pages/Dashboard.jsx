import { useEffect, useState } from "react";
import {
  Activity,
  FileText,
  Search,
  ShieldAlert,
  Siren,
} from "lucide-react";

import api from "../services/api";
import StatCard from "../components/StatCard";
import StatusBadge from "../components/StatusBadge";


function Dashboard() {
  const [stats, setStats] = useState(null);
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");


  const loadDashboard = async () => {
    try {
      setLoading(true);
      setError("");

      const [dashboardResponse, alertsResponse] =
        await Promise.all([
          api.get("/dashboard/"),
          api.get("/alerts/"),
        ]);

      setStats(dashboardResponse.data);
      setAlerts(alertsResponse.data.slice(0, 4));
    } catch (requestError) {
      setError(
        requestError.response?.data?.detail ||
          "Unable to load dashboard data."
      );
    } finally {
      setLoading(false);
    }
  };


  useEffect(() => {
    loadDashboard();
  }, []);


  return (
    <div className="dashboard-page">
      <div className="page-heading">
        <div>
          <h1>Dashboard</h1>

          <p>
            Here's what's happening across your security
            environment.
          </p>
        </div>

        <div className="system-status">
          <Activity size={17} />
          <span>System Operational</span>
        </div>
      </div>


      {error && (
        <div className="login-error">
          {error}
        </div>
      )}


      <div className="stats-grid">
        <StatCard
          title="Active Alerts"
          value={loading ? "..." : stats?.open_alerts ?? 0}
          description={
            loading
              ? "Loading alert status"
              : `${stats?.critical_alerts ?? 0} critical alerts`
          }
          icon={ShieldAlert}
          variant="danger"
        />

        <StatCard
          title="Open Incidents"
          value={loading ? "..." : stats?.open_incidents ?? 0}
          description={
            loading
              ? "Loading incident status"
              : `${stats?.total_incidents ?? 0} total incidents`
          }
          icon={Siren}
          variant="warning"
        />

        <StatCard
          title="Security Logs"
          value={loading ? "..." : stats?.total_logs ?? 0}
          description="Logs stored in the system"
          icon={FileText}
        />

        <StatCard
          title="Known IOCs"
          value={loading ? "..." : stats?.total_iocs ?? 0}
          description="Indicators tracked in the system"
          icon={Search}
        />
      </div>


      <div className="dashboard-grid">
        <div className="dashboard-card">
          <div className="card-header">
            <div>
              <h3>Recent Alerts</h3>
              <p>Latest detected security events</p>
            </div>

            <a href="/alerts">View all</a>
          </div>


          <div className="alert-list">
            {loading ? (
              <div className="alert-row">
                <span>Loading alerts...</span>
              </div>
            ) : alerts.length === 0 ? (
              <div className="alert-row">
                <span>No alerts available.</span>
              </div>
            ) : (
              alerts.map((alert) => (
                <div
                  className="alert-row"
                  key={alert.id}
                >
                  <div>
                    <strong>
                      {alert.title}
                    </strong>

                    <span>
                      {alert.source}
                    </span>
                  </div>

                  <StatusBadge
                    status={alert.severity}
                  />
                </div>
              ))
            )}
          </div>
        </div>


        <div className="dashboard-card">
          <div className="card-header">
            <div>
              <h3>System Health</h3>
              <p>Current platform status</p>
            </div>
          </div>


          <div className="health-list">
            <div className="health-item">
              <span>API Server</span>
              <StatusBadge status="Online" />
            </div>

            <div className="health-item">
              <span>Database</span>
              <StatusBadge status="Online" />
            </div>

            <div className="health-item">
              <span>Log Collector</span>
              <StatusBadge status="Online" />
            </div>

            <div className="health-item">
              <span>Threat Detection</span>
              <StatusBadge status="Online" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}


export default Dashboard;