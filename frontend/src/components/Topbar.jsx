import {
  Bell,
  UserCircle,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";


function Topbar() {
  const { user } = useAuth();


  return (
    <header className="topbar">
      <div>
        <h2>
          Security Operations Center
        </h2>

        <p>
          Monitor and respond to security events
        </p>
      </div>


      <div className="topbar-actions">
        <button
          type="button"
          className="icon-button"
          aria-label="Notifications"
        >
          <Bell size={20} />

          <span className="notification-dot" />
        </button>


        <div className="user-info">
          <UserCircle size={34} />

          <div>
            <strong>
              {user?.username ||
                "Security Analyst"}
            </strong>

            <span>
              {user?.email ||
                "Administrator"}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}


export default Topbar;