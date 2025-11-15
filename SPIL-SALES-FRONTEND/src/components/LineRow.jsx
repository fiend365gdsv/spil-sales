import React from 'react';


export default function LineRow({ line, index, items, onChange, onRemove }){
const handleField = (field) => (e) => {
const value = e.target.value;
onChange(index, { ...line, [field]: value });
};


const calc = () => {
const q = parseFloat(line.quantity) || 0;
const p = parseFloat(line.price) || 0;
const t = parseFloat(line.taxRate) || 0;
const excl = q * p;
const tax = excl * (t / 100);
const incl = excl + tax;
return { excl, tax, incl };
};


const { excl, tax, incl } = calc();


return (
<tr>
<td className="p-2 border">
<select value={line.itemId ?? ''} onChange={handleField('itemId')} className="p-1">
<option value="">--</option>
{items.map(i => <option key={i.itemId} value={i.itemId} data-price={i.price}>{i.itemCode}</option>)}
</select>
</td>
<td className="p-2 border">
<select value={line.itemId ?? ''} onChange={handleField('itemId')} className="p-1">
<option value="">--</option>
{items.map(i => <option key={i.itemId} value={i.itemId}>{i.description}</option>)}
</select>
</td>
<td className="p-2 border"><input value={line.note} onChange={handleField('note')} className="p-1 w-full" /></td>
<td className="p-2 border"><input value={line.quantity} onChange={handleField('quantity')} className="p-1 w-20" /></td>
<td className="p-2 border"><input value={line.price} onChange={handleField('price')} className="p-1 w-24" /></td>
<td className="p-2 border"><input value={line.taxRate} onChange={handleField('taxRate')} className="p-1 w-20" /></td>
<td className="p-2 border">{excl.toFixed(2)}</td>
<td className="p-2 border">{tax.toFixed(2)}</td>
<td className="p-2 border">{incl.toFixed(2)}</td>
<td className="p-2 border"><button onClick={() => onRemove(index)} className="text-red-600">Remove</button></td>
</tr>
);
}