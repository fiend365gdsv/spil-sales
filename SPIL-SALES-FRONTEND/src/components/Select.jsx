import React from 'react';
export default function Select({ value, onChange, options, label, name }){
return (
<label className="block">
{label && <span className="text-sm font-medium text-gray-700">{label}</span>}
<select name={name} value={value ?? ''} onChange={onChange} className="mt-1 block w-full rounded border-gray-300 p-2">
<option value="">-- Select --</option>
{options.map(opt => (
<option key={opt.value} value={opt.value}>{opt.label}</option>
))}
</select>
</label>
);
}