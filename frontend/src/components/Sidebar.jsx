import {
  FileText,
  LayoutDashboard,
  LogOut,
  Search,
  ShieldAlert,
  Siren,
} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";

import { useAuth } from "../context/AuthContext";


function Sidebar() {
  const navigate = useNavigate();
  const { logout } = useAuth();


  const links = [
    {
      name: "Dashboard",
      path: "/",
      icon: LayoutDashboard,
    },
    {
      name: "Security Logs",
      path: "/logs",
      icon: FileText,
    },
    {
      name: "Alerts",
      path: "/alerts",
      icon: ShieldAlert,
    },
    {
      name: "Incidents",
      path: "/incidents",
      icon: Siren,
    },
    {
      name: "IOCs",
      path: "/iocs",
      icon: Search,
    },
  ];


  const handleLogout = () => {
    logout();

    navigate("/login", {
      replace: true,
    });
  };


  return (
    <aside className="sidebar">
      <div className="brand">
        <div className="brand-icon">
          S
        </div>

        <div>
          <h2>SOC Sentinel</h2>
          <span>
            Security Operations
          </span>
        </div>
      </div>


      <nav className="sidebar-nav">
        <p className="nav-label">
          MONITORING
        </p>

        {links.map((link) => {
          const Icon = link.icon;

          return (
            <NavLink
              key={link.path}
              to={link.path}
              end={link.path === "/"}
              className={({ isActive }) =>
                `nav-link ${
                  isActive ? "active" : ""
                }`
              }
            >
              <Icon size={19} />
              <span>{link.name}</span>
            </NavLink>
          );
        })}
      </nav>


      <div className="sidebar-bottom">
        <button
          type="button"
          className="logout-button"
          onClick={handleLogout}
        >
          <LogOut size={18} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
}


export default Sidebar;