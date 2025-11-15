import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchClients as apiFetchClients } from '../../src/services/ordersService';


export const fetchClients = createAsyncThunk('clients/fetchAll', async () => {
const res = await apiFetchClients();
return res.data;
});


const clientsSlice = createSlice({
name: 'clients',
initialState: { list: [], status: 'idle' },
reducers: {},
extraReducers: (builder) => {
builder
.addCase(fetchClients.pending, (state) => { state.status = 'loading'; })
.addCase(fetchClients.fulfilled, (state, action) => { state.status = 'succeeded'; state.list = action.payload; })
.addCase(fetchClients.rejected, (state) => { state.status = 'failed'; });
},
});


export default clientsSlice.reducer;