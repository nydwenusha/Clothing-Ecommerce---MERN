import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { logout } from '../services/authService';

const Header = () => {
    const { currentUser, setCurrentUser } = useAuth();
    
    const handleLogout = () => {
        logout();
        setCurrentUser(null);
    };
    
    return (
        <header className="bg-gray-800 text-white p-4">
            <div className="container mx-auto flex justify-between items-center">
                <Link to="/" className="text-2xl font-bold">
                    Clothing Store
                </Link>
                
                <nav className="flex items-center space-x-6">
                    <Link to="/products">Products</Link>
                    <Link to="/cart">Cart</Link>
                    
                    {currentUser ? (
                        <>
                            <Link to="/orders">Orders</Link>
                            <span>Hello, {currentUser.name}</span>
                            <button 
                                onClick={handleLogout}
                                className="bg-red-500 px-3 py-1 rounded"
                            >
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login">Login</Link>
                            <Link to="/register">Register</Link>
                        </>
                    )}
                </nav>
            </div>
        </header>
    );
};

export default Header;