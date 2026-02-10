import React from "react";

export default function DeleteConfirmModal({ onConfirm, onCancel }) {
  return (
    <div style={overlayStyle}>
      <div style={modalStyle}>
        <h3>Confirm Delete</h3>
        <p>Are you sure you want to delete this customer?</p>

        <div style={{ marginTop: "15px", textAlign: "right" }}>
          <button onClick={onCancel} style={{ marginRight: "10px" }}>
            Cancel
          </button>
          <button
            onClick={onConfirm}
            style={{ backgroundColor: "red", color: "white" }}
          >
            Delete
          </button>
        </div>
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
  zIndex: 1000,
};

const modalStyle = {
  background: "white",
  padding: "20px",
  borderRadius: "6px",
  width: "320px",
};
