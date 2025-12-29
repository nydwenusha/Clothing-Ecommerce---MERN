import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const ProductCard = ({ product }) => {
    const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
    const [addingToCart, setAddingToCart] = useState(false);
    
    const handleAddToCart = async () => {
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
    
    return (
        <div className="border rounded-lg p-4 shadow-sm">
            <img 
                src={product.imageUrl} 
                alt={product.name}
                className="w-full h-48 object-cover mb-3"
            />
            <Link to={`/products/${product._id}`} className="text-lg font-semibold hover:underline">
                {product.name}
            </Link>
            <p className="text-gray-600 text-sm mt-1">{product.description}</p>
            <p className="text-lg font-bold mt-2">${product.price}</p>
            <p className="text-sm text-gray-500">Category: {product.category}</p>
            
            <div className="mt-3">
                <label className="block text-sm font-medium mb-1">Size:</label>
                <div className="flex space-x-2">
                    {product.sizes.map(size => (
                        <button
                            key={size}
                            className={`px-3 py-1 border rounded ${
                                selectedSize === size ? 'bg-blue-500 text-white' : 'bg-gray-100'
                            }`}
                            onClick={() => setSelectedSize(size)}
                        >
                            {size}
                        </button>
                    ))}
                </div>
            </div>
            
            <button
                onClick={handleAddToCart}
                disabled={addingToCart}
                className="w-full mt-4 bg-blue-500 text-white py-2 rounded hover:bg-blue-600 disabled:opacity-50"
            >
                {addingToCart ? 'Adding...' : 'Add to Cart'}
            </button>
        </div>
    );
};

export default ProductCard;