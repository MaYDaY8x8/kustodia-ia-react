const API_URL = 'http://localhost:3001/productos';

export const obtenerProductos = async () => {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error('Error al obtener datos de productos');
  }
  return response.json();
};

export const obtenerProductoPorId = async (id) => {
  const response = await fetch(`${API_URL}/${id}`);
  if (!response.ok) {
    throw new Error('Error al obtener el producto');
  }
  return response.json();
};

export const crearProducto = async (producto) => {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(producto),
  });
  if (!response.ok) {
    throw new Error('Error al crear el producto');
  }
  return response.json();
};

export const actualizarProducto = async (id, producto) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(producto),
  });
  if (!response.ok) {
    throw new Error('Error al actualizar el producto');
  }
  return response.json();
};