async function request(path, method = "GET", body) {
  const res = await fetch(`/api${path}`, {
    method,
    headers: body && { "Content-Type": "application/json" },
    body: body && JSON.stringify(body),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "Can't reach the server. Is it running?");
  return data;
}

export const api = {
  products: () => request("/products"),
  product: (id) => request(`/products/${id}`),
  search: (q) => request(`/products/search?q=${encodeURIComponent(q)}`),
  cart: () => request("/cart"),
  summary: () => request("/cart/summary"),
  add: (productId) => request("/cart", "POST", { productId, quantity: 1 }),
  update: (id, quantity) => request(`/cart/${id}`, "PUT", { quantity }),
  remove: (id) => request(`/cart/${id}`, "DELETE"),
  clear: () => request("/cart", "DELETE"),
};

export const src = (path) => `/api${path}`;
export const money = (n) => `$${n.toFixed(2)}`;