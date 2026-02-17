import { useEffect } from "react";

export default function Notification({ type, message, onClose }) {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [message, onClose]);

  if (!message) return null;

  const styles = {
    padding: "10px 15px",
    marginBottom: "12px",
    borderRadius: "4px",
    color: "white",
    backgroundColor: type === "success" ? "#2e7d32" : "#c62828",
  };

  return (
    <div style={styles}>
      {message}
    </div>
  );
}
