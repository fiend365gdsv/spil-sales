import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchOrders as apiFetchOrders, getOrder as apiGetOrder, createOrder as apiCreateOrder, updateOrder as apiUpdateOrder } from '../../src/services/ordersService';


export const fetchOrders = createAsyncThunk('orders/fetchAll', async () => {
const res = await apiFetchOrders();
return res.data;
});


export const getOrder = createAsyncThunk('orders/get', async (id) => {
const res = await apiGetOrder(id);
return res.data;
});


export const createOrder = createAsyncThunk('orders/create', async (dto) => {
const res = await apiCreateOrder(dto);
return res.data;
});


export const updateOrder = createAsyncThunk('orders/update', async ({ id, dto }) => {
await apiUpdateOrder(id, dto);
return { id, dto };
});


const ordersSlice = createSlice({
name: 'orders',
initialState: { list: [], current: null, status: 'idle' },
reducers: {},
extraReducers: (builder) => {
builder
.addCase(fetchOrders.fulfilled, (state, action) => { state.list = action.payload; })
.addCase(getOrder.fulfilled, (state, action) => { state.current = action.payload; })
.addCase(createOrder.fulfilled, (state, action) => { state.list.push(action.payload); })
.addCase(updateOrder.fulfilled, (state, action) => {
const idx = state.list.findIndex(o => o.salesOrderId === action.payload.id);
if (idx !== -1) state.list[idx] = action.payload.dto;
});
},
});


export default ordersSlice.reducer;