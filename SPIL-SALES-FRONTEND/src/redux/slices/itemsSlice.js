import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { fetchItems as apiFetchItems } from '../../src/services/ordersService';


export const fetchItems = createAsyncThunk('items/fetchAll', async () => {
const res = await apiFetchItems();
return res.data;
});


const itemsSlice = createSlice({
name: 'items',
initialState: { list: [], status: 'idle' },
reducers: {},
extraReducers: (builder) => {
builder
.addCase(fetchItems.pending, (state) => { state.status = 'loading'; })
.addCase(fetchItems.fulfilled, (state, action) => { state.status = 'succeeded'; state.list = action.payload; })
.addCase(fetchItems.rejected, (state) => { state.status = 'failed'; });
},
});


export default itemsSlice.reducer;