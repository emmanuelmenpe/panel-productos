import React from 'react';
import { Head, Link, useForm } from '@inertiajs/react';

export default function Edit({ product }) {
    const { data, setData, put, errors, processing } = useForm({
        name: product.name, description: product.description || '', price: product.price, sku: product.sku, stock: product.stock
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        put(`/products/${product.id}`);
    };

    return (
        <div className="min-h-screen bg-gray-100 p-8">
            <Head title="Editar Producto" />
            <div className="max-w-2xl mx-auto bg-white rounded-lg shadow-md p-6">
                <h1 className="text-2xl font-bold text-gray-800 mb-6">Editar Producto</h1>
                
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-gray-700">Nombre</label>
                        <input type="text" value={data.name} onChange={e => setData('name', e.target.value)} className="w-full border-gray-300 rounded-md shadow-sm mt-1" />
                        {errors.name && <span className="text-red-500 text-sm">{errors.name}</span>}
                    </div>

                    <div>
                        <label className="block text-gray-700">SKU (Código único)</label>
                        <input type="text" value={data.sku} onChange={e => setData('sku', e.target.value)} className="w-full border-gray-300 rounded-md shadow-sm mt-1" />
                        {errors.sku && <span className="text-red-500 text-sm">{errors.sku}</span>}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-gray-700">Precio</label>
                            <input type="number" step="0.01" value={data.price} onChange={e => setData('price', e.target.value)} className="w-full border-gray-300 rounded-md shadow-sm mt-1" />
                            {errors.price && <span className="text-red-500 text-sm">{errors.price}</span>}
                        </div>
                        <div>
                            <label className="block text-gray-700">Stock</label>
                            <input type="number" value={data.stock} onChange={e => setData('stock', e.target.value)} className="w-full border-gray-300 rounded-md shadow-sm mt-1" />
                            {errors.stock && <span className="text-red-500 text-sm">{errors.stock}</span>}
                        </div>
                    </div>

                    <div>
                        <label className="block text-gray-700">Descripción</label>
                        <textarea value={data.description} onChange={e => setData('description', e.target.value)} className="w-full border-gray-300 rounded-md shadow-sm mt-1" rows="3"></textarea>
                        {errors.description && <span className="text-red-500 text-sm">{errors.description}</span>}
                    </div>

                    <div className="flex justify-end space-x-3 pt-4 border-t">
                        <Link href="/products" className="px-4 py-2 bg-gray-200 text-gray-700 rounded hover:bg-gray-300 transition">Cancelar</Link>
                        <button type="submit" disabled={processing} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition">Guardar Producto</button>
                    </div>
                </form>
            </div>
        </div>
    );
}