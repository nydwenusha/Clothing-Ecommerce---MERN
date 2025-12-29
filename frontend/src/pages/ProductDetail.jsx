import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';

const ProductDetail = () => {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [selectedSize, setSelectedSize] = useState('');
    const [addingToCart, setAddingToCart] = useState(false);
    
    useEffect(() => {
        fetchProduct();
    }, [id]);
    
    const fetchProduct = async () => {
        try {
            const response = await api.get(`/products/${id}`);
            setProduct(response.data);
            setSelectedSize(response.data.sizes[0]);
        } catch (error) {
            console.error('Error fetching product:', error);
        } finally {
            setLoading(false);
        }
    };
    
    const handleAddToCart = async () => {
        if (!selectedSize) {
            alert('Please select a size');
            return;
        }
        
        setAddingToCart(true);
        try {
            await api.post('/cart/add', {
                productId: product._id,
                size: selectedSize,
            });
            alert('Added to cart!');
        } catch (error) {
            alert('Error adding to cart');
        } finally {
            setAddingToCart(false);
        }
    };
    
    if (loading) {
        return <div className="container mx-auto px-4 py-8">Loading...</div>;
    }
    
    if (!product) {
        return <div className="container mx-auto px-4 py-8">Product not found</div>;
    }
    
    return (
        <div className="container mx-auto px-4 py-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Product Image */}
                <div>
                    <img 
                        src={product.imageUrl} 
                        alt={product.name}
                        className="w-full rounded-lg shadow-lg"
                    />
                </div>
                
                {/* Product Info */}
                <div>
                    <h1 className="text-3xl font-bold mb-4">{product.name}</h1>
                    <p className="text-gray-600 mb-6">{product.description}</p>
                    <p className="text-2xl font-bold mb-6">${product.price}</p>
                    
                    {/* Category */}
                    <p className="mb-4">
                        <span className="font-semibold">Category:</span> {product.category}
                    </p>
                    
                    {/* Size Selection */}
                    <div className="mb-6">
                        <p className="font-semibold mb-2">Select Size:</p>
                        <div className="flex space-x-2">
                            {product.sizes.map(size => (
                                <button
                                    key={size}
                                    onClick={() => setSelectedSize(size)}
                                    className={`px-4 py-2 border rounded ${
                                        selectedSize === size ? 'bg-blue-500 text-white' : 'bg-gray-100'
                                    }`}
                                >
                                    {size}
                                </button>
                            ))}
                        </div>
                    </div>
                    
                    {/* Add to Cart Button */}
                    <button
                        onClick={handleAddToCart}
                        disabled={addingToCart}
                        className="w-full bg-blue-500 text-white py-3 rounded hover:bg-blue-600 disabled:opacity-50"
                    >
                        {addingToCart ? 'Adding to Cart...' : 'Add to Cart'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductDetail;