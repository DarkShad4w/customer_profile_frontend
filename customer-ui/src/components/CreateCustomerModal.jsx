import { useState } from "react";
import Notification from "./Notification";

export default function CreateCustomerModal({ onClose, onCreate }) {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [notification, setNotification] = useState({
    type: "",
    message: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await onCreate(form);
      setNotification({
        type: "success",
        message: "Customer created successfully",
      });

      setTimeout(() => {
        onClose();
      }, 1200);
    } catch (err) {
      setNotification({
        type: "error",
        message: err.message || "Failed to create customer",
      });
    }
  };

  return (
    <div style={overlayStyle}>
      <div style={modalStyle}>
        <h3>Create Customer</h3>

        <Notification
          type={notification.type}
          message={notification.message}
          onClose={() => setNotification({ type: "", message: "" })}
        />

        <form onSubmit={handleSubmit}>
          <input
            name="name"
            placeholder="Name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            required
          />

          <input
            name="phone"
            placeholder="Phone"
            value={form.phone}
            onChange={handleChange}
            required
          />

          <div style={{ marginTop: "10px" }}>
            <button type="submit">Create</button>
            <button type="button" onClick={onClose} style={{ marginLeft: "6px" }}>
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* styles */
const overlayStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  background: "rgba(0,0,0,0.3)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
};

const modalStyle = {
  background: "white",
  padding: "20px",
  borderRadius: "6px",
  width: "300px",
};
