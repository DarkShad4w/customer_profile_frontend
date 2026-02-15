import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";

export default function Navbar() {
  const { user, role, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 20px",
        backgroundColor: "#1976d2",
        color: "white",
      }}
    >
      <button onClick={() => navigate(-1)}>← Back</button>

      <h3>Customer App</h3>

      <div>
        {user && (
          <span style={{ marginRight: "15px" }}>
            {user.email || user["cognito:username"] || "User"} ({role})
          </span>
        )}
        <button onClick={handleLogout}>Logout</button>
      </div>
    </div>
  );
}
