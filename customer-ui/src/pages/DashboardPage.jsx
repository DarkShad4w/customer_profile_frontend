import { useNavigate } from "react-router-dom";

export default function DashboardPage() {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <h2>Dashboard</h2>
      <button onClick={() => navigate("/customers")}>
        Manage Customers
      </button>
    </div>
  );
}

const styles = {
  container: {
    padding: "40px",
  },
};
