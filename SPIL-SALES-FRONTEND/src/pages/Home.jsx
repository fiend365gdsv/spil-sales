import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchOrders } from '../redux/slices/ordersSlice';
import { useNavigate } from 'react-router-dom';


export default function Home(){
const dispatch = useDispatch();
const navigate = useNavigate();
const orders = useSelector(s => s.orders.list || []);


useEffect(() => { dispatch(fetchOrders()); }, [dispatch]);


return (
<div>
<div className="flex justify-between items-center mb-4">
<h2 className="text-xl font-semibold">Orders</h2>
<div>
<button onClick={() => navigate('/orders/new')} className="px-4 py-2 bg-blue-600 text-white rounded">Add New</button>
</div>
</div>


<div className="bg-white rounded shadow overflow-hidden">
<table className="w-full">
<thead>
<tr className="bg-gray-100">
<th className="p-3 text-left">Order #</th>
<th className="p-3 text-left">Customer</th>
<th className="p-3 text-left">Date</th>
<th className="p-3 text-left">Created By</th>
<th className="p-3 text-left">Lines</th>
</tr>
</thead>
<tbody>
{orders.map(o => (
<tr key={o.salesOrderId} className="border-b hover:bg-gray-50 cursor-pointer" onDoubleClick={() => navigate(`/orders/${o.salesOrderId}`)}>
<td className="p-3">{o.orderNumber}</td>
<td className="p-3">{o.client?.name}</td>
<td className="p-3">{new Date(o.orderDate).toLocaleDateString()}</td>
<td className="p-3">{o.createdBy}</td>
<td className="p-3">{o.lines?.length || 0}</td>
</tr>
))}
</tbody>
</table>
</div>
</div>
);
}