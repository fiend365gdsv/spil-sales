import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchClients } from '../redux/slices/clientsSlice';
import { fetchItems } from '../redux/slices/itemsSlice';
import { createOrder, getOrder, updateOrder } from '../redux/slices/ordersSlice';
import { useNavigate, useParams } from 'react-router-dom';
import LineRow from '../components/LineRow';

export default function SalesOrderForm() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const clients = useSelector(s => s.clients.list);
  const items = useSelector(s => s.items.list);
  const current = useSelector(s => s.orders.current);

  const [form, setForm] = useState({
    orderNumber: '',
    clientId: '',
    orderDate: '',
    createdBy: '',
    addressLine1: '',
    addressLine2: '',
    city: '',
    postalCode: '',
    lines: []
  });

  useEffect(() => {
    dispatch(fetchClients());
    dispatch(fetchItems());
    if (id) dispatch(getOrder(id));
  }, [dispatch, id]);

  useEffect(() => {
    if (current && id) {
      setForm({
        orderNumber: current.orderNumber || '',
        clientId: current.clientId || '',
        orderDate: current.orderDate || '',
        createdBy: current.createdBy || '',
        addressLine1: current.client?.addressLine1 || '',
        addressLine2: current.client?.addressLine2 || '',
        city: current.client?.city || '',
        postalCode: current.client?.postalCode || '',
        lines: current.lines?.map(l => ({ ...l })) || []
      });
    }
  }, [current, id]);

  const handleClientChange = (e) => {
    const clientId = parseInt(e.target.value) || '';
    const client = clients.find(c => c.clientId === clientId);
    setForm(prev => ({
      ...prev,
      clientId,
      addressLine1: client?.addressLine1 || '',
      addressLine2: client?.addressLine2 || '',
      city: client?.city || '',
      postalCode: client?.postalCode || ''
    }));
  };

  const addLine = () =>
    setForm(prev => ({
      ...prev,
      lines: [...prev.lines, { itemId: '', note: '', quantity: 0, price: 0, taxRate: 0 }]
    }));

  const updateLine = (index, newLine) =>
    setForm(prev => {
      const lines = [...prev.lines];
      lines[index] = newLine;
      return { ...prev, lines };
    });

  const removeLine = (index) =>
    setForm(prev => {
      const lines = [...prev.lines];
      lines.splice(index, 1);
      return { ...prev, lines };
    });

  const calcTotals = () => {
    return form.lines.reduce(
      (acc, l) => {
        const q = parseFloat(l.quantity) || 0;
        const p = parseFloat(l.price) || 0;
        const t = parseFloat(l.taxRate) || 0;

        const excl = q * p;
        const tax = excl * (t / 100);
        const incl = excl + tax;

        acc.excl += excl;
        acc.tax += tax;
        acc.incl += incl;
        return acc;
      },
      { excl: 0, tax: 0, incl: 0 }
    );
  };

  const totals = calcTotals();

  const onSubmit = async () => {
    const dto = {
      orderNumber: form.orderNumber,
      clientId: parseInt(form.clientId),
      orderDate: form.orderDate || new Date().toISOString(),
      createdBy: form.createdBy,
      lines: form.lines.map(l => ({
        itemId: parseInt(l.itemId),
        note: l.note,
        quantity: Number(l.quantity),
        price: Number(l.price),
        taxRate: Number(l.taxRate)
      }))
    };

    if (id) {
      await dispatch(updateOrder({ id: parseInt(id), dto }));
    } else {
      await dispatch(createOrder(dto));
    }
    navigate('/');
  };

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-xl font-semibold">{id ? 'Edit' : 'New'} Sales Order</h2>
        <div>
          <button onClick={() => navigate('/')} className="px-3 py-2 bg-gray-200 rounded">
            Back
          </button>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-4">
        <div>
          <label className="block text-sm font-medium">Customer</label>
          <select
            value={form.clientId || ''}
            onChange={handleClientChange}
            className="mt-1 block w-full rounded border-gray-300 p-2"
          >
            <option value="">-- Select --</option>
            {clients.map(c => (
              <option key={c.clientId} value={c.clientId}>
                {c.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium">Order Number</label>
          <input
            value={form.orderNumber}
            onChange={e => setForm(prev => ({ ...prev, orderNumber: e.target.value }))}
            className="mt-1 block w-full rounded border-gray-300 p-2"
          />
        </div>

        <div>
          <label className="block text-sm font-medium">Order Date</label>
          <input
            type="date"
            value={form.orderDate ? form.orderDate.split('T')[0] : ''}
            onChange={e => setForm(prev => ({ ...prev, orderDate: e.target.value }))}
            className="mt-1 block w-full rounded border-gray-300 p-2"
          />
        </div>
      </div>

      <div className="flex flex-col gap-2 mb-4">
        <input
          placeholder="Address Line 1"
          value={form.addressLine1}
          onChange={e => setForm(prev => ({ ...prev, addressLine1: e.target.value }))}
          className="p-2 border rounded"
        />
        <input
          placeholder="Address Line 2"
          value={form.addressLine2}
          onChange={e => setForm(prev => ({ ...prev, addressLine2: e.target.value }))}
          className="p-2 border rounded"
        />
        <input
          placeholder="City"
          value={form.city}
          onChange={e => setForm(prev => ({ ...prev, city: e.target.value }))}
          className="p-2 border rounded"
        />
        <input
          placeholder="Postal Code"
          value={form.postalCode}
          onChange={e => setForm(prev => ({ ...prev, postalCode: e.target.value }))}
          className="p-2 border rounded"
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr>
              <th className="p-2 border">Item Code</th>
              <th className="p-2 border">Description</th>
              <th className="p-2 border">Note</th>
              <th className="p-2 border">Quantity</th>
              <th className="p-2 border">Price</th>
              <th className="p-2 border">Tax %</th>
              <th className="p-2 border">Excl</th>
              <th className="p-2 border">Tax</th>
              <th className="p-2 border">Incl</th>
              <th className="p-2 border">Action</th>
            </tr>
          </thead>

          <tbody>
            {form.lines.map((line, idx) => (
              <LineRow
                key={idx}
                index={idx}
                line={line}
                items={items}
                onChange={updateLine}
                onRemove={removeLine}
              />
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-2 flex gap-2">
        <button onClick={addLine} className="px-3 py-2 bg-blue-600 text-white rounded">
          Add Line
        </button>

        <button
          onClick={() =>
            setForm({
              orderNumber: '',
              clientId: '',
              orderDate: '',
              createdBy: '',
              addressLine1: '',
              addressLine2: '',
              city: '',
              postalCode: '',
              lines: []
            })
          }
          className="px-3 py-2 bg-gray-200 rounded"
        >
          Clear
        </button>
      </div>

      <div className="mt-4 p-4 bg-white rounded shadow">
        <div className="flex justify-end gap-6">
          <div>
            <div className="text-sm text-gray-500">Excl Total</div>
            <div className="font-semibold">{totals.excl.toFixed(2)}</div>
          </div>
          <div>
            <div className="text-sm text-gray-500">Tax Total</div>
            <div className="font-semibold">{totals.tax.toFixed(2)}</div>
          </div>
          <div>
            <div className="text-sm text-gray-500">Incl Total</div>
            <div className="font-semibold">{totals.incl.toFixed(2)}</div>
          </div>
        </div>

        <div className="mt-4 flex justify-end gap-2">
          <button onClick={onSubmit} className="px-4 py-2 bg-green-600 text-white rounded">
            Save Order
          </button>
          <button onClick={() => window.print()} className="px-4 py-2 bg-gray-200 rounded">
            Print
          </button>
        </div>
      </div>
    </div>
  );
}
