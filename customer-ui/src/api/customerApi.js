const BASE_URL = import.meta.env.VITE_API_BASE_URL;

function getAuthHeaders() {
  const token = localStorage.getItem("access_token");

  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

/* ================= CREATE ================= */
export async function createCustomer(data) {
  const res = await fetch(`${BASE_URL}/customers/create-customer`, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(data),
  });

  if (!res.ok) throw new Error("Failed to create customer");

  return res.json();
}

/* ================= READ (WITH FILTERS) ================= */
export async function getCustomers(page, size, filters) {
  const params = new URLSearchParams({
    page,
    size,
    ...(filters.name && { name: filters.name }),
    ...(filters.email && { email: filters.email }),
    ...(filters.status && { status: filters.status }),
  });

  const res = await fetch(
    `${BASE_URL}/customers?${params.toString()}`,
    {
      method: "GET",
      headers: getAuthHeaders(),
    }
  );

  if (!res.ok) throw new Error("Failed to fetch customers");

  return res.json();
}

/* ================= READ BY ID ================= */
export async function getCustomerById(id) {
  const res = await fetch(
    `${BASE_URL}/customers/get-customer-by-id/${id}`,
    {
      headers: getAuthHeaders(),
    }
  );

  if (!res.ok) throw new Error("Customer not found");

  return res.json();
}

/* ================= UPDATE ================= */
export async function updateCustomer(id, data) {
  const res = await fetch(
    `${BASE_URL}/customers/update-customer/${id}`,
    {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify(data),
    }
  );

  if (!res.ok) throw new Error("Failed to update customer");

  return res.json();
}

/* ================= DELETE ================= */
export async function deleteCustomer(id) {
  const res = await fetch(
    `${BASE_URL}/customers/delete-customer/${id}`,
    {
      method: "DELETE",
      headers: getAuthHeaders(),
    }
  );

  if (!res.ok) throw new Error("Failed to delete customer");
}
