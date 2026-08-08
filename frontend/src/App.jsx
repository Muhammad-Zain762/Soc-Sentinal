import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";

import ProtectedRoute from "./components/ProtectedRoute";
import Layout from "./components/Layout";

import Dashboard from "./pages/Dashboard";
import Logs from "./pages/Logs";
import Alerts from "./pages/Alerts";
import Incidents from "./pages/Incidents";
import IOCs from "./pages/IOCs";
import Login from "./pages/Login";


function ProtectedPage({ children }) {
  return (
    <ProtectedRoute>
      <Layout>
        {children}
      </Layout>
    </ProtectedRoute>
  );
}


function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>

          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/"
            element={
              <ProtectedPage>
                <Dashboard />
              </ProtectedPage>
            }
          />

          <Route
            path="/logs"
            element={
              <ProtectedPage>
                <Logs />
              </ProtectedPage>
            }
          />

          <Route
            path="/alerts"
            element={
              <ProtectedPage>
                <Alerts />
              </ProtectedPage>
            }
          />

          <Route
            path="/incidents"
            element={
              <ProtectedPage>
                <Incidents />
              </ProtectedPage>
            }
          />

          <Route
            path="/iocs"
            element={
              <ProtectedPage>
                <IOCs />
              </ProtectedPage>
            }
          />

        </Routes>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;