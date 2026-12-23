const IMAGE_HOST = "https://cdn.dummyjson.com";
export let products = [];
export const cart = new Map(); // productId -> quantity

// Rewrite image links so the browser only ever talks to this server
const local = (url) => `/img?path=${encodeURIComponent(new URL(url).pathname)}`;

export async function loadProducts() {
  const res = await fetch("https://dummyjson.com/products?limit=0");
  if (!res.ok) throw new Error(`Could not load products (${res.status})`);
  const data = await res.json();
  products = data.products.map((p) => ({
    ...p,
    thumbnail: local(p.thumbnail),
    images: p.images.map(local),
  }));
}

export const findProduct = (id) => products.find((p) => p.id === Number(id));

export async function imageProxy(req, res, next) {
  try {
    const url = new URL(String(req.query.path), IMAGE_HOST);
    if (url.origin !== IMAGE_HOST) return res.sendStatus(400);
    const img = await fetch(url);
    if (!img.ok) return res.sendStatus(img.status);
    res.type(img.headers.get("content-type"));
    res.set("Cache-Control", "public, max-age=86400");
    res.send(Buffer.from(await img.arrayBuffer()));
  } catch (e) {
    next(e);
  }
}