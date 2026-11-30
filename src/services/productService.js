const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export const getProducts = async () => {
  const response = await fetch(`${API_URL}/api/products`);

  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to fetch products");
  }

  return data.products;
};

export const getProductById = async (id) => {
  const response = await fetch(`${API_URL}/api/products/${id}`);

  const data = await response.json();

  if (!response.ok || !data.success) {
    throw new Error(data.message || "Failed to fetch product");
  }

  return data.product;
};
