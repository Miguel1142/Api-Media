import axios from "axios";

const API_URL = "http://localhost:4000/api/genres";

// Obtener todos
export const getGeneros = () => {
  return axios.get(API_URL);
};

// Crear
export const crearGenero = (data) => {
  return axios.post(API_URL, data);
};

// Eliminar
export const eliminarGenero = (id) => {
  return axios.delete(`${API_URL}/${id}`);
};

// Actualizar (editar)
export const actualizarGenero = (id, data) => {
  return axios.put(`${API_URL}/${id}`, data);
};