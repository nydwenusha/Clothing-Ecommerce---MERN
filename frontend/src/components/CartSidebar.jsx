import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';

const CartSidebar = ({ isOpen, onClose }) => {
    const [cart, setCart] = useState(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    
    useEffect(() => {
        if (isOpen) {
            fetchCart();
        }
    }, [isOpen]);
    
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
    
    const handleCheckout = () => {
        onClose();
        navigate('/checkout');
    };
    
    if (!isOpen) return null;
    
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50">
            <div className="fixed right-0 top-0 h-full w-96 bg-white shadow-lg p-6 overflow-auto">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold">Your Cart</h2>
                    <button 
                        onClick={onClose}
                        className="text-gray-500 hover:text-gray-700"
                    >
                        ✕
                    </button>
                </div>
                
                {loading ? (
                    <p>Loading...</p>
                ) : cart?.items?.length === 0 ? (
                    <p>Your cart is empty</p>
                ) : (
                    <>
                        <div className="space-y-4">
                            {cart?.items?.map(item => (
                                <div key={item._id} className="flex items-center border-b pb-4">
                                    <img 
                                        src={item.product?.imageUrl} 
                                        alt={item.product?.name}
                                        className="w-16 h-16 object-cover mr-4"
                                    />
                                    <div className="flex-1">
                                        <h4 className="font-semibold">{item.product?.name}</h4>
                                        <p className="text-sm text-gray-600">
                                            Size: {item.size} × {item.quantity}
                                        </p>
                                        <p className="text-sm font-bold">
                                            ${(item.product?.price * item.quantity).toFixed(2)}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        
                        <div className="mt-6 pt-6 border-t">
                            <div className="flex justify-between text-lg font-bold">
                                <span>Total:</span>
                                <span>
                                    ${cart?.items?.reduce((total, item) => 
                                        total + (item.product?.price * item.quantity), 0
                                    ).toFixed(2)}
                                </span>
                            </div>
                            
                            <button
                                onClick={handleCheckout}
                                className="w-full mt-4 bg-green-500 text-white py-3 rounded hover:bg-green-600"
                            >
                                Proceed to Checkout
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default CartSidebar;