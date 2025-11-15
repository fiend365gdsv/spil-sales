import api from './api';


export const fetchClients = () => api.get('/Clients');
export const fetchItems = () => api.get('/Items');
export const fetchOrders = () => api.get('/SalesOrders');
export const getOrder = (id) => api.get(`/SalesOrders/${id}`);
export const createOrder = (dto) => api.post('/SalesOrders', dto);
export const updateOrder = (id, dto) => api.put(`/SalesOrders/${id}`, dto);