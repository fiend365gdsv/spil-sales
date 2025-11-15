import React from 'react';
export default function Input({ label, ...props }){
return (
<label className="block">
{label && <span className="text-sm font-medium text-gray-700">{label}</span>}
<input {...props} className="mt-1 block w-full rounded border-gray-300 p-2" />
</label>
);
}