const BASE_URL = `https://fakestoreapi.com/products` ;

export const getProductsApi = async () => {
  const response = await fetch(BASE_URL);
  const data = response.json();
  return data;
};

export const addProductApi = async (newProduct) => {
  const response = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newProduct),
  });
  const data = response.json();
  return data;
};

export const deleteProductApi = async (id) => {
  await fetch(`${BASE_URL}/${id}`, { method: "DELETE" });
  return id;
};

export const editProductApi = async (id, updatedData) => {
  const response = await fetch(`${BASE_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updatedData),
  });
  const data = response.json();
  return data;
}