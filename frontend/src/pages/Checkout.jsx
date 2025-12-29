import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';
import ProtectedRoute from '../components/ProtectedRoute';

const Checkout = () => {
    const [loading, setLoading] = useState(false);
    const [orderSuccess, setOrderSuccess] = useState(false);
    const [orderDetails, setOrderDetails] = useState(null);
    const { currentUser } = useAuth();
    const navigate = useNavigate();
    
    const handlePlaceOrder = async () => {
        setLoading(true);
        try {
            const response = await api.post('/orders');
            setOrderDetails(response.data.order);
            setOrderSuccess(true);
        } catch (error) {
            alert('Error placing order: ' + error.response?.data?.message);
        } finally {
            setLoading(false);
        }
    };
    
    if (orderSuccess && orderDetails) {
        return (
            <div className="container mx-auto px-4 py-8 text-center">
                <h1 className="text-3xl font-bold mb-6 text-green-600">Order Placed Successfully!</h1>
                <div className="bg-white p-6 rounded-lg shadow-md max-w-lg mx-auto">
                    <h2 className="text-xl font-bold mb-4">Order Details</h2>
                    <p><strong>Order ID:</strong> {orderDetails.orderId}</p>
                    <p><strong>Order Date:</strong> {new Date(orderDetails.orderDate).toLocaleDateString()}</p>
                    <p><strong>Total:</strong> ${orderDetails.totalPrice.toFixed(2)}</p>
                    <p className="mt-4">A confirmation email has been sent to {currentUser.email}</p>
                    
                    <button
                        onClick={() => navigate('/')}
                        className="mt-6 bg-blue-500 text-white px-6 py-2 rounded hover:bg-blue-600"
                    >
                        Continue Shopping
                    </button>
                </div>
            </div>
        );
    }
    
    return (
        <ProtectedRoute>
            <div className="container mx-auto px-4 py-8">
                <h1 className="text-3xl font-bold mb-8">Checkout</h1>
                
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Shipping Information */}
                    <div>
                        <h2 className="text-xl font-bold mb-4">Shipping Information</h2>
                        <div className="bg-gray-50 p-6 rounded-lg">
                            <p><strong>Name:</strong> {currentUser?.name}</p>
                            <p><strong>Email:</strong> {currentUser?.email}</p>
                            <p className="mt-4">
                                <em>Note: This is a demo checkout. No real payment required.</em>
                            </p>
                        </div>
                    </div>
                    
                    {/* Order Summary */}
                    <div>
                        <h2 className="text-xl font-bold mb-4">Order Summary</h2>
                        <div className="bg-gray-50 p-6 rounded-lg">
                            <p className="text-lg font-bold mb-4">Mock Payment</p>
                            <p className="mb-4">No real payment processing in this demo.</p>
                            
                            <button
                                onClick={handlePlaceOrder}
                                disabled={loading}
                                className="w-full bg-green-500 text-white py-3 rounded hover:bg-green-600 disabled:opacity-50"
                            >
                                {loading ? 'Processing...' : 'Place Order'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </ProtectedRoute>
    );
};

export default Checkout;