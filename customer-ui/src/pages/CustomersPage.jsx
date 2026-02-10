import { useEffect, useState } from "react";
import {
  getCustomers,
  getCustomerById,
  deleteCustomer,
  updateCustomer,
  createCustomer,
} from "../api/customerApi";
import { useAuth } from "../auth/AuthContext";
import CreateCustomerModal from "../components/CreateCustomerModal";
import DeleteConfirmModal from "../components/DeleteConfirmModal";
import Notification from "../components/Notification";

export default function CustomersPage() {
  const { role } = useAuth();

  const [customers, setCustomers] = useState([]);
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [loading, setLoading] = useState(false);

  /* 🔍 FILTERS */
  const [filters, setFilters] = useState({
    name: "",
    email: "",
    status: "ACTIVE",
  });

  /* 🔍 SEARCH BY ID */
  const [searchId, setSearchId] = useState("");

  /* NOTIFICATIONS */
  const [notification, setNotification] = useState({
    type: "",
    message: "",
  });

  /* MODALS */
  const [showCreate, setShowCreate] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  /* EDIT */
  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  /* ---------- LOAD CUSTOMERS (FILTER + PAGINATION) ---------- */
  const loadCustomers = async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        page,
        size: 5,
        ...(filters.name && { name: filters.name }),
        ...(filters.email && { email: filters.email }),
        ...(filters.status && { status: filters.status }),
      });

      const res = await fetch(
        `${import.meta.env.VITE_API_BASE_URL}/customers?${params}`
      );

      if (!res.ok) throw new Error();

      const data = await res.json();
      setCustomers(data.content);
      setTotalPages(data.totalPages);
    } catch {
      setNotification({
        type: "error",
        message: "Failed to load customers",
      });
    } finally {
      setLoading(false);
    }
  };

  /* IMPORTANT FIX */
  useEffect(() => {
    if (!searchId) {
      loadCustomers();
    }
  }, [page]);

  /* ---------- APPLY FILTERS ---------- */
  const applyFilters = () => {
    setSearchId("");
    setPage(0);
    loadCustomers();
  };

  const clearAll = () => {
    setFilters({ name: "", email: "", status: "ACTIVE" });
    setSearchId("");
    setPage(0);
    loadCustomers();
  };

  /* ---------- SEARCH BY ID ---------- */
  const handleSearchById = async () => {
    if (!searchId) return;

    setLoading(true);
    try {
      const customer = await getCustomerById(searchId);
      setCustomers([customer]);
      setTotalPages(1);
      setPage(0);
    } catch (err) {
      setCustomers([]);
      setNotification({
        type: "error",
        message: err.message || "Customer not found",
      });
    } finally {
      setLoading(false);
    }
  };

  /* ---------- EDIT ---------- */
  const handleEdit = (c) => {
    setEditingId(c.id);
    setEditData({
      name: c.name,
      email: c.email,
      phone: c.phone,
    });
  };

  const handleSave = async (id) => {
    try {
      await updateCustomer(id, editData);
      setEditingId(null);
      setNotification({
        type: "success",
        message: "Customer updated successfully",
      });
      loadCustomers();
    } catch {
      setNotification({
        type: "error",
        message: "Update failed",
      });
    }
  };

  /* ---------- DELETE ---------- */
  const handleDeleteRequest = (id) => {
    setDeleteId(id);
    setShowDelete(true);
  };

  const handleDeleteConfirm = async () => {
    try {
      await deleteCustomer(deleteId);
      setShowDelete(false);
      setDeleteId(null);
      setNotification({
        type: "success",
        message: "Customer deleted successfully",
      });
      loadCustomers();
    } catch {
      setNotification({
        type: "error",
        message: "Delete failed",
      });
    }
  };

  /* ---------- CREATE ---------- */
  const handleCreateCustomer = async (data) => {
    try {
      await createCustomer(data);
      setShowCreate(false);
      setNotification({
        type: "success",
        message: "Customer created successfully",
      });
      loadCustomers();
    } catch (err) {
      setNotification({
        type: "error",
        message: err.message || "Create failed",
      });
    }
  };

  /* ---------- UI ---------- */
  return (
    <div style={{ padding: "20px" }}>
      <h2>Customers</h2>

      <Notification
        type={notification.type}
        message={notification.message}
        onClose={() => setNotification({ type: "", message: "" })}
      />

      {/* FILTER BAR */}
      <div style={{ marginBottom: "15px" }}>
        <input
          placeholder="Search by name"
          value={filters.name}
          onChange={(e) =>
            setFilters({ ...filters, name: e.target.value })
          }
        />

        <input
          placeholder="Search by email"
          value={filters.email}
          onChange={(e) =>
            setFilters({ ...filters, email: e.target.value })
          }
          style={{ marginLeft: "8px" }}
        />

        <select
          value={filters.status}
          onChange={(e) =>
            setFilters({ ...filters, status: e.target.value })
          }
          style={{ marginLeft: "8px" }}
        >
          <option value="ACTIVE">ACTIVE</option>
          <option value="INACTIVE">INACTIVE</option>
        </select>

        <button onClick={applyFilters} style={{ marginLeft: "8px" }}>
          Apply
        </button>
        <button onClick={clearAll} style={{ marginLeft: "5px" }}>
          Clear
        </button>
      </div>

      {/* SEARCH BY ID */}
      <div style={{ marginBottom: "15px" }}>
        <input
          placeholder="Search by Customer ID"
          value={searchId}
          onChange={(e) => setSearchId(e.target.value)}
          style={{ width: "200px" }}
        />
        <button onClick={handleSearchById} style={{ marginLeft: "8px" }}>
          Search
        </button>
      </div>

      {/* CREATE */}
      <button
        onClick={() => setShowCreate(true)}
        disabled={role !== "ADMIN"}
        style={{
          marginBottom: "15px",
          opacity: role === "ADMIN" ? 1 : 0.5,
        }}
      >
        Create Customer
      </button>

      {showCreate && (
        <CreateCustomerModal
          onClose={() => setShowCreate(false)}
          onCreate={handleCreateCustomer}
        />
      )}

      {showDelete && (
        <DeleteConfirmModal
          onConfirm={handleDeleteConfirm}
          onCancel={() => setShowDelete(false)}
        />
      )}

      {loading && <p>Loading...</p>}
      {!loading && customers.length === 0 && <p>No customers found</p>}

      {!loading && customers.length > 0 && (
        <table border="1" cellPadding="8">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
  {customers.map((c) => (
    <tr key={c.id}>
      <td>{c.id}</td>

      {/* NAME */}
      <td>
        {editingId === c.id ? (
          <input
            value={editData.name}
            onChange={(e) =>
              setEditData({ ...editData, name: e.target.value })
            }
          />
        ) : (
          c.name
        )}
      </td>

      {/* EMAIL */}
      <td>
        {editingId === c.id ? (
          <input
            value={editData.email}
            onChange={(e) =>
              setEditData({ ...editData, email: e.target.value })
            }
          />
        ) : (
          c.email
        )}
      </td>

      {/* PHONE */}
      <td>
        {editingId === c.id ? (
          <input
            value={editData.phone}
            onChange={(e) =>
              setEditData({ ...editData, phone: e.target.value })
            }
          />
        ) : (
          c.phone
        )}
      </td>

      <td>{c.status}</td>

      {/* ACTIONS */}
      <td>
        {editingId === c.id ? (
          <>
            <button onClick={() => handleSave(c.id)}>Save</button>
            <button
              onClick={() => setEditingId(null)}
              style={{ marginLeft: "6px" }}
            >
              Cancel
            </button>
          </>
        ) : (
          <>
            <button
              disabled={role !== "ADMIN"}
              onClick={() => handleEdit(c)}
            >
              Edit
            </button>
            <button
              disabled={role !== "ADMIN"}
              onClick={() => handleDeleteRequest(c.id)}
              style={{ marginLeft: "6px" }}
            >
              Delete
            </button>
          </>
        )}
      </td>
    </tr>
  ))}
</tbody>

        </table>
      )}

      {/* PAGINATION */}
      <div style={{ marginTop: "15px" }}>
        <button
          disabled={page === 0 || searchId}
          onClick={() => setPage(page - 1)}
        >
          Prev
        </button>
        <span style={{ margin: "0 10px" }}>
          Page {page + 1} of {totalPages}
        </span>
        <button
          disabled={page === totalPages - 1 || searchId}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}
