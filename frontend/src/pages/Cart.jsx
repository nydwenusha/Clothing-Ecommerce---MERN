import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const Cart = () => {
    const [cart, setCart] = useState(null);
    const [loading, setLoading] = useState(true);
    const { currentUser } = useAuth();
    const navigate = useNavigate();
    
    useEffect(() => {
        fetchCart();
    }, []);
    
    const fetchCart = async () => {
        try {
            const response = await api.get('/cart');
            setCart(response.data);
        } catch (error) {
            console.error('Error fetching cart:', error);
        } finally {
            setLoading(false);
        }
    };
    
    const handleUpdateQuantity = async (itemId, newQuantity) => {
        try {
            await api.put(`/cart/${itemId}`, { quantity: newQuantity });
            fetchCart();
        } catch (error) {
            console.error('Error updating cart:', error);
        }
    };
    
    const handleRemoveItem = async (itemId) => {
        try {
            await api.delete(`/cart/${itemId}`);
            fetchCart();
        } catch (error) {
            console.error('Error removing item:', error);
        }
    };
    
    const handleCheckout = () => {
        if (!currentUser) {
            alert('Please login to checkout');
            navigate('/login');
            return;
        }
        navigate('/checkout');
    };
    
    if (loading) {
        return <div className="container mx-auto px-4 py-8">Loading cart...</div>;
    }
    
    const total = cart?.items?.reduce((sum, item) => {
        return sum + (item.product?.price * item.quantity);
    }, 0) || 0;
    
    return (
        <div className="container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
            
            {cart?.items?.length === 0 ? (
                <div className="text-center py-12">
                    <p className="text-xl mb-4">Your cart is empty</p>
                    <Link to="/products" className="text-blue-500 hover:underline">
                        Continue Shopping
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    <div className="lg:col-span-2">
                        {cart?.items?.map(item => (
                            <div key={item._id} className="flex items-center border-b py-6">
                                <img 
                                    src={item.product?.imageUrl} 
                                    alt={item.product?.name}
                                    className="w-24 h-24 object-cover mr-6"
                                />
                                
                                <div className="flex-1">
                                    <Link 
                                        to={`/products/${item.product?._id}`}
                                        className="text-lg font-semibold hover:underline"
                                    >
                                        {item.product?.name}
                                    </Link>
                                    <p className="text-gray-600">Size: {item.size}</p>
                                    <p className="text-lg font-bold">${item.product?.price}</p>
                                </div>
                                
                                <div className="flex items-center space-x-4">
                                    <div className="flex items-center border rounded">
                                        <button
                                            onClick={() => handleUpdateQuantity(item._id, item.quantity - 1)}
                                            className="px-3 py-1"
                                            disabled={item.quantity <= 1}
                                        >
                                            -
                                        </button>
                                        <span className="px-4">{item.quantity}</span>
                                        <button
                                            onClick={() => handleUpdateQuantity(item._id, item.quantity + 1)}
                                            className="px-3 py-1"
                                        >
                                            +
                                        </button>
                                    </div>
                                    
                                    <button
                                        onClick={() => handleRemoveItem(item._id)}
                                        className="text-red-500 hover:text-red-700"
                                    >
                                        Remove
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                    
                    {/* Order Summary */}
                    <div className="bg-gray-50 p-6 rounded-lg h-fit">
                        <h2 className="text-xl font-bold mb-4">Order Summary</h2>
                        
                        <div className="space-y-3 mb-6">
                            <div className="flex justify-between">
                                <span>Subtotal</span>
                                <span>${total.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between">
                                <span>Shipping</span>
                                <span>Free</span>
                            </div>
                            <div className="flex justify-between text-lg font-bold pt-3 border-t">
                                <span>Total</span>
                                <span>${total.toFixed(2)}</span>
                            </div>
                        </div>
                        
                        <button
                            onClick={handleCheckout}
                            className="w-full bg-green-500 text-white py-3 rounded hover:bg-green-600"
                        >
                            Proceed to Checkout
                        </button>
                        
                        {!currentUser && (
                            <p className="mt-4 text-sm text-center text-gray-600">
                                Please login to complete your purchase
                            </p>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default Cart;