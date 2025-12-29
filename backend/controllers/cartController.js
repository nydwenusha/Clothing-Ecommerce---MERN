const Cart = require('../models/Cart');
const Product = require('../models/Product');

const getOrCreateCart = async (userId = null, sessionId = null) => {
    let cart;
    
    if (userId) {
        cart = await Cart.findOne({ user: userId });
    } else if (sessionId) {
        cart = await Cart.findOne({ sessionId });
    }
    
    if (!cart) {
        cart = await Cart.create({
            user: userId || null,
            sessionId: sessionId || null,
            items: [],
        });
    }
    
    return cart;
};

const getCart = async (req, res) => {
    try {
        const userId = req.user ? req.user._id : null;
        const sessionId = req.headers['session-id'];
        
        const cart = await getOrCreateCart(userId, sessionId);
        
        // Populate product details
        await cart.populate('items.product');
        
        res.json(cart);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const addToCart = async (req, res) => {
    try {
        const { productId, size, quantity = 1 } = req.body;
        const userId = req.user ? req.user._id : null;
        const sessionId = req.headers['session-id'] || Math.random().toString(36).substring(7);
        
        const product = await Product.findById(productId);
        if (!product) {
            return res.status(404).json({ message: 'Product not found' });
        }
        
        if (!product.sizes.includes(size)) {
            return res.status(400).json({ message: 'Invalid size for this product' });
        }
        
        const cart = await getOrCreateCart(userId, sessionId);
        
        // Check if item already exists in cart
        const existingItemIndex = cart.items.findIndex(
            item => item.product.toString() === productId && item.size === size
        );
        
        if (existingItemIndex > -1) {
            cart.items[existingItemIndex].quantity += quantity;
        } else {
            cart.items.push({
                product: productId,
                size,
                quantity,
            });
        }
        
        await cart.save();
        
        res.json({
            message: 'Product added to cart',
            cartId: cart._id,
            sessionId: sessionId,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const updateCartItem = async (req, res) => {
    try {
        const { itemId } = req.params;
        const { quantity } = req.body;
        const userId = req.user ? req.user._id : null;
        const sessionId = req.headers['session-id'];
        
        const cart = await getOrCreateCart(userId, sessionId);
        const itemIndex = cart.items.findIndex(item => item._id.toString() === itemId);
        
        if (itemIndex === -1) {
            return res.status(404).json({ message: 'Item not found in cart' });
        }
        
        if (quantity <= 0) {
            cart.items.splice(itemIndex, 1);
        } else {
            cart.items[itemIndex].quantity = quantity;
        }
        
        await cart.save();
        
        res.json({ message: 'Cart updated' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const removeFromCart = async (req, res) => {
    try {
        const { itemId } = req.params;
        const userId = req.user ? req.user._id : null;
        const sessionId = req.headers['session-id'];
        
        const cart = await getOrCreateCart(userId, sessionId);
        cart.items = cart.items.filter(item => item._id.toString() !== itemId);
        
        await cart.save();
        
        res.json({ message: 'Item removed from cart' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { getCart, addToCart, updateCartItem, removeFromCart };