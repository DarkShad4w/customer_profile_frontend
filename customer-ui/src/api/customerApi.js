const BASE_URL = import.meta.env.VITE_API_BASE_URL;

/* ================= CREATE ================= */
export async function createCustomer(data) {
  const res = await fetch(`${BASE_URL}/customers/create-customer`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name: data.name,
      email: data.email,
      phone: data.phone,
    }),
  });

  if (!res.ok) {
    let message = "Failed to create customer";
    try {
      const err = await res.json();
      message = err.message || message;
    } catch {}
    throw new Error(message);
  }

  return res.json();
}

/* ================= READ (PAGINATION + FILTERS) ================= */
export async function getCustomers(page = 0, size = 5) {
  const res = await fetch(
    `${BASE_URL}/customers?page=${page}&size=${size}`
  );

  if (!res.ok) {
    throw new Error("Failed to fetch customers");
  }

  return res.json();
}

/* ================= READ BY ID ================= */
export async function getCustomerById(id) {
  const res = await fetch(
    `${BASE_URL}/customers/get-customer-by-id/${id}`
  );

  if (!res.ok) {
    let message = "Customer not found";
    try {
      const err = await res.json();
      message = err.message || message;
    } catch {}
    throw new Error(message);
  }

  return res.json();
}

/* ================= UPDATE ================= */
export async function updateCustomer(id, data) {
  const res = await fetch(
    `${BASE_URL}/customers/update-customer/${id}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: data.name,
        email: data.email,
        phone: data.phone,
      }),
    }
  );

  if (!res.ok) {
    let message = "Failed to update customer";
    try {
      const err = await res.json();
      message = err.message || message;
    } catch {}
    throw new Error(message);
  }

  return res.json();
}

/* ================= DELETE ================= */
export async function deleteCustomer(id) {
  const res = await fetch(
    `${BASE_URL}/customers/delete-customer/${id}`,
    {
      method: "DELETE",
    }
  );

  if (!res.ok) {
    let message = "Failed to delete customer";
    try {
      const err = await res.json();
      message = err.message || message;
    } catch {}
    throw new Error(message);
  }
}
