import { Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import CustomersPage from "./pages/CustomersPage";
import PrivateRoute from "./auth/PrivateRoute";
import OidcCallback from "./auth/OidcCallback";
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/login" element={<LoginPage />} />

      {/* Cognito redirect */}
      <Route path="/oidc/callback" element={<OidcCallback />} />

      {/* Protected */}
      <Route
        path="/dashboard"
        element={
          <PrivateRoute>
            <>
              <Navbar />
              <DashboardPage />
            </>
          </PrivateRoute>
        }
      />

      <Route
        path="/customers"
        element={
          <PrivateRoute>
            <>
              <Navbar />
              <CustomersPage />
            </>
          </PrivateRoute>
        }
      />

      {/* Default */}
      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}
