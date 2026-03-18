import React, { useState } from 'react';
import { Head, Link, router } from '@inertiajs/react';
import Swal from 'sweetalert2';

export default function Index({ products, filters }) {
    const [search, setSearch] = useState(filters.search || '');

    const handleSearch = (e) => {
        e.preventDefault();
        router.get('/products', { search: search }, { preserveState: true, replace: true });
    };

    const handleDelete = (id) => {
        Swal.fire({
            title: '¿Estás seguro?',
            text: "Esta acción no se puede deshacer",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#ef4444',
            cancelButtonColor: '#6b7280',
            confirmButtonText: 'Sí, eliminar',
            cancelButtonText: 'Cancelar'
        }).then((result) => {
            if (result.isConfirmed) {
                router.delete(`/products/${id}`, {
                    onSuccess: () => {
                        Swal.fire('¡Eliminado!', 'El producto ha sido borrado.', 'success');
                    }
                });
            }
        });
    };

    return (
        <div className="min-h-screen bg-gray-100 p-4 sm:p-8">
            <Head title="Panel de Productos" />
            <div className="max-w-7xl mx-auto bg-white rounded-lg shadow-md p-4 sm:p-6">
                
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-6 gap-4">
                    <h1 className="text-xl sm:text-2xl font-bold text-gray-800">Administración de Productos</h1>
                    
                    <div className="flex flex-col sm:flex-row w-full lg:w-auto gap-3">
                        <form onSubmit={handleSearch} className="flex w-full sm:w-auto">
                            <input 
                                type="text" 
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Buscar..." 
                                className="border-gray-300 rounded-l-md shadow-sm w-full sm:w-64 focus:border-blue-300 focus:ring focus:ring-blue-200 focus:ring-opacity-50"
                            />
                            <button type="submit" className="bg-gray-200 px-4 py-2 rounded-r-md border border-l-0 border-gray-300 hover:bg-gray-300 transition">
                                Buscar
                            </button>
                        </form>
                        <Link 
                            href="/products/create" 
                            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition flex justify-center items-center whitespace-nowrap w-full sm:w-auto"
                        >
                            + Nuevo Producto
                        </Link>
                    </div>
                </div>

                <div className="overflow-x-auto mb-6 border rounded-md">
                    <table className="w-full text-left border-collapse min-w-[600px]">
                        <thead>
                            <tr className="bg-gray-200 text-gray-700">
                                <th className="p-3 border-b">SKU</th>
                                <th className="p-3 border-b">Nombre</th>
                                <th className="p-3 border-b">Precio</th>
                                <th className="p-3 border-b">Stock</th>
                                <th className="p-3 border-b text-center">Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {products.data.length === 0 ? (
                                <tr>
                                    <td colSpan="5" className="text-center p-4 text-gray-500">No se encontraron productos.</td>
                                </tr>
                            ) : (
                                products.data.map((product) => (
                                    <tr key={product.id} className="hover:bg-gray-50">
                                        <td className="p-3 border-b text-sm">{product.sku}</td>
                                        <td className="p-3 border-b font-medium">{product.name}</td>
                                        <td className="p-3 border-b text-sm">${product.price}</td>
                                        <td className="p-3 border-b text-sm">{product.stock}</td>
                                        <td className="p-3 border-b text-center space-x-3">
                                            <Link href={`/products/${product.id}/edit`} className="text-indigo-600 hover:text-indigo-900 font-medium">
                                                Editar
                                            </Link>
                                            <button onClick={() => handleDelete(product.id)} className="text-red-600 hover:text-red-900 font-medium">
                                                Eliminar
                                            </button>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>

                {products.links && products.links.length > 3 && (
                    <div className="flex flex-wrap justify-center gap-1 sm:gap-2 mt-4">
                        {products.links.map((link, index) => (
                            <Link
                                key={index}
                                href={link.url || '#'}
                                className={`px-3 py-1 sm:px-4 sm:py-2 border rounded text-xs sm:text-sm transition-colors ${
                                    link.active 
                                        ? 'bg-blue-600 text-white border-blue-600' 
                                        : 'bg-white text-gray-700 hover:bg-gray-100'
                                } ${!link.url ? 'opacity-50 cursor-not-allowed' : ''}`}
                                dangerouslySetInnerHTML={{ __html: link.label }}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}