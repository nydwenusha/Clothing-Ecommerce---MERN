import React, { useState, useEffect } from 'react';
import api from '../services/api';
import ProductCard from '../components/ProductCard';

const Products = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        search: '',
        category: '',
        size: '',
        minPrice: '',
        maxPrice: '',
    });
    const [pagination, setPagination] = useState({
        page: 1,
        totalPages: 1,
        total: 0,
    });
    
    useEffect(() => {
        fetchProducts();
    }, [filters, pagination.page]);
    
    const fetchProducts = async () => {
        try {
            const params = new URLSearchParams({
                ...filters,
                page: pagination.page,
                limit: 12,
            }).toString();
            
            const response = await api.get(`/products?${params}`);
            setProducts(response.data.products);
            setPagination({
                page: response.data.page,
                totalPages: response.data.pages,
                total: response.data.total,
            });
        } catch (error) {
            console.error('Error fetching products:', error);
        } finally {
            setLoading(false);
        }
    };
    
    const handleFilterChange = (e) => {
        setFilters({
            ...filters,
            [e.target.name]: e.target.value,
        });
        setPagination({ ...pagination, page: 1 });
    };
    
    const handlePageChange = (newPage) => {
        setPagination({ ...pagination, page: newPage });
        window.scrollTo(0, 0);
    };
    
    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8">Products</h1>
            
            {/* Filters */}
            <div className="bg-gray-100 p-4 rounded-lg mb-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
                    <input
                        type="text"
                        name="search"
                        placeholder="Search products..."
                        value={filters.search}
                        onChange={handleFilterChange}
                        className="px-3 py-2 border rounded"
                    />
                    
                    <select
                        name="category"
                        value={filters.category}
                        onChange={handleFilterChange}
                        className="px-3 py-2 border rounded"
                    >
                        <option value="">All Categories</option>
                        <option value="Men">Men</option>
                        <option value="Women">Women</option>
                        <option value="Kids">Kids</option>
                    </select>
                    
                    <select
                        name="size"
                        value={filters.size}
                        onChange={handleFilterChange}
                        className="px-3 py-2 border rounded"
                    >
                        <option value="">All Sizes</option>
                        <option value="S">Small</option>
                        <option value="M">Medium</option>
                        <option value="L">Large</option>
                        <option value="XL">Extra Large</option>
                    </select>
                    
                    <input
                        type="number"
                        name="minPrice"
                        placeholder="Min Price"
                        value={filters.minPrice}
                        onChange={handleFilterChange}
                        className="px-3 py-2 border rounded"
                    />
                    
                    <input
                        type="number"
                        name="maxPrice"
                        placeholder="Max Price"
                        value={filters.maxPrice}
                        onChange={handleFilterChange}
                        className="px-3 py-2 border rounded"
                    />
                </div>
            </div>
            
            {/* Products Grid */}
            {loading ? (
                <p>Loading products...</p>
            ) : (
                <>
                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
                        {products.map(product => (
                            <ProductCard key={product._id} product={product} />
                        ))}
                    </div>
                    
                    {/* Pagination */}
                    {pagination.totalPages > 1 && (
                        <div className="mt-8 flex justify-center space-x-2">
                            <button
                                onClick={() => handlePageChange(pagination.page - 1)}
                                disabled={pagination.page === 1}
                                className="px-4 py-2 border rounded disabled:opacity-50"
                            >
                                Previous
                            </button>
                            
                            {[...Array(pagination.totalPages)].map((_, i) => (
                                <button
                                    key={i + 1}
                                    onClick={() => handlePageChange(i + 1)}
                                    className={`px-4 py-2 border rounded ${
                                        pagination.page === i + 1 ? 'bg-blue-500 text-white' : ''
                                    }`}
                                >
                                    {i + 1}
                                </button>
                            ))}
                            
                            <button
                                onClick={() => handlePageChange(pagination.page + 1)}
                                disabled={pagination.page === pagination.totalPages}
                                className="px-4 py-2 border rounded disabled:opacity-50"
                            >
                                Next
                            </button>
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

export default Products;