import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Home from './pages/Home';
import SalesOrderForm from './pages/SalesOrderForm.jsx';


export default function App() {
return (
<div className="min-h-screen bg-gray-50">
<header className="bg-white shadow">
<div className="container py-4">
<h1 className="text-2xl font-semibold text-gray-800">SpilSales</h1>
</div>
</header>


<main className="container mt-6">
<Routes>
<Route path="/" element={<Home />} />
<Route path="/orders/new" element={<SalesOrderForm />} />
<Route path="/orders/:id" element={<SalesOrderForm />} />
<Route path="*" element={<Navigate to="/" replace />} />
</Routes>
</main>
</div>
);
}