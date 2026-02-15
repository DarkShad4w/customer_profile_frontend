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

  const [filters, setFilters] = useState({
    name: "",
    email: "",
    status: "ACTIVE",
  });

  const [searchId, setSearchId] = useState("");

  const [editingId, setEditingId] = useState(null);
  const [editData, setEditData] = useState({
    name: "",
    email: "",
    phone: "",
  });

  const [showCreate, setShowCreate] = useState(false);
  const [showDelete, setShowDelete] = useState(false);
  const [deleteId, setDeleteId] = useState(null);

  const [notification, setNotification] = useState({
    type: "",
    message: "",
  });

  const showMessage = (type, message) => {
    setNotification({ type, message });
    setTimeout(() => {
      setNotification({ type: "", message: "" });
    }, 2000);
  };

  /* ================= LOAD ================= */
  const loadCustomers = async () => {
    setLoading(true);
    try {
      const data = await getCustomers(page, 5, filters);
      setCustomers(data.content);
      setTotalPages(data.totalPages);
    } catch {
      showMessage("error", "Failed to load customers");
    } finally {
      setLoading(false);
    }
  };

  /* 🔥 FIX: React to BOTH page + filters */
  useEffect(() => {
    if (!searchId) {
      loadCustomers();
    }
  }, [page, filters]);

  /* ================= FILTERS ================= */
  const applyFilters = () => {
    setSearchId("");
    setPage(0);
    // ❌ removed manual loadCustomers()
  };

  const clearFilters = () => {
    setSearchId("");
    setFilters({
      name: "",
      email: "",
      status: "ACTIVE",
    });
    setPage(0);
    // ❌ removed manual loadCustomers()
  };

  /* ================= SEARCH BY ID ================= */
  const handleSearchById = async () => {
    if (!searchId) return;

    setLoading(true);
    try {
      const customer = await getCustomerById(searchId);
      setCustomers([customer]);
      setTotalPages(1);
      setPage(0);
    } catch {
      showMessage("error", "Customer not found");
      setCustomers([]);
    } finally {
      setLoading(false);
    }
  };

  /* ================= CREATE ================= */
  const handleCreateCustomer = async (data) => {
    try {
      await createCustomer(data);
      setShowCreate(false);
      showMessage("success", "Customer created successfully");
      loadCustomers();
    } catch {
      showMessage("error", "Create failed");
    }
  };

  /* ================= DELETE ================= */
  const handleDeleteRequest = (id) => {
    setDeleteId(id);
    setShowDelete(true);
  };

  const handleDeleteConfirm = async () => {
    try {
      await deleteCustomer(deleteId);
      setShowDelete(false);
      setDeleteId(null);
      showMessage("success", "Customer deleted successfully");
      loadCustomers();
    } catch {
      showMessage("error", "Delete failed");
    }
  };

  /* ================= EDIT ================= */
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
      showMessage("success", "Customer updated successfully");
      loadCustomers();
    } catch {
      showMessage("error", "Update failed");
    }
  };

  /* ================= UI ================= */
  return (
    <div style={{ padding: "20px" }}>
      <h2>Customers</h2>

      <Notification
        type={notification.type}
        message={notification.message}
        onClose={() => setNotification({ type: "", message: "" })}
      />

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

      {/* FILTERS */}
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
          style={{ marginLeft: 8 }}
        />

        <select
          value={filters.status}
          onChange={(e) =>
            setFilters({ ...filters, status: e.target.value })
          }
          style={{ marginLeft: 8 }}
        >
          <option value="ACTIVE">ACTIVE</option>
          <option value="INACTIVE">INACTIVE</option>
        </select>

        <button onClick={applyFilters} style={{ marginLeft: 8 }}>
          Apply
        </button>

        <button onClick={clearFilters} style={{ marginLeft: 4 }}>
          Clear
        </button>
      </div>

      {/* SEARCH BY ID */}
      <div style={{ marginBottom: 15 }}>
        <input
          placeholder="Search by Customer ID"
          value={searchId}
          onChange={(e) => setSearchId(e.target.value)}
        />

        <button onClick={handleSearchById} style={{ marginLeft: 8 }}>
          Search
        </button>
      </div>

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

                <td>
                  {editingId === c.id ? (
                    <>
                      <button onClick={() => handleSave(c.id)}>
                        Save
                      </button>
                      <button
                        onClick={() => setEditingId(null)}
                        style={{ marginLeft: 4 }}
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
                        style={{ marginLeft: 4 }}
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
      <div style={{ marginTop: 15 }}>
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
