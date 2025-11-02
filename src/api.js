import axios from "axios";

const BASE_URL = "http://localhost:5000/api/orders";

export const getOrders = () => axios.get(BASE_URL);
export const addOrder = (data) => axios.post(BASE_URL, data);
export const updateOrder = (id, status) => axios.put(`${BASE_URL}/${id}`, { status });
export const deleteOrder = (id) => axios.delete(`${BASE_URL}/${id}`);
