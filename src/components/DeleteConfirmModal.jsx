import React from "react";

export default function DeleteConfirmModal({ onConfirm, onCancel }) {
  return (
    <div style={overlayStyle}>
      <div style={modalStyle}>
        <h3>Confirm Delete</h3>
        <p style={{ marginTop: "10px" }}>
          Are you sure you want to delete this customer?
        </p>

        <div style={{ marginTop: "20px", display: "flex", justifyContent: "flex-end" }}>
          <button onClick={onCancel} style={cancelBtn}>
            Cancel
          </button>
          <button onClick={onConfirm} style={deleteBtn}>
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

const overlayStyle = {
  position: "fixed",
  top: 0,
  left: 0,
  width: "100%",
  height: "100%",
  background: "rgba(0,0,0,0.4)",
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  zIndex: 1000,
};

const modalStyle = {
  background: "white",
  padding: "25px",
  borderRadius: "10px",
  width: "350px",
  boxShadow: "0 8px 25px rgba(0,0,0,0.2)",
};

const cancelBtn = {
  backgroundColor: "#e0e0e0",
  border: "none",
  padding: "8px 14px",
  borderRadius: "6px",
  cursor: "pointer",
};

const deleteBtn = {
  backgroundColor: "#d32f2f",
  color: "white",
  border: "none",
  padding: "8px 14px",
  borderRadius: "6px",
  cursor: "pointer",
  marginLeft: "10px",
};
