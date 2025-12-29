const Order = require('../models/Order');
const Cart = require('../models/Cart');
const Product = require('../models/Product');
const nodemailer = require('nodemailer');

const generateOrderId = () => {
    return 'ORD-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9).toUpperCase();
};

const sendOrderEmail = async (userEmail, order) => {
    try {
        const transporter = nodemailer.createTransport({
            host: process.env.EMAIL_HOST,
            port: process.env.EMAIL_PORT,
            secure: false,
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.EMAIL_PASS,
            },
        });
        
        const emailHtml = `
            <h1>Order Confirmation</h1>
            <p>Thank you for your order!</p>
            <h2>Order Details:</h2>
            <p><strong>Order ID:</strong> ${order.orderId}</p>
            <p><strong>Order Date:</strong> ${new Date(order.orderDate).toLocaleDateString()}</p>
            <h3>Items:</h3>
            <ul>
                ${order.items.map(item => `
                    <li>${item.name} (Size: ${item.size}) - ${item.quantity} x $${item.price}</li>
                `).join('')}
            </ul>
            <h3>Total: $${order.totalPrice.toFixed(2)}</h3>
        `;
        
        await transporter.sendMail({
            from: `"Clothing Store" <${process.env.EMAIL_USER}>`,
            to: userEmail,
            subject: `Order Confirmation - ${order.orderId}`,
            html: emailHtml,
        });
        
        console.log('Order confirmation email sent');
    } catch (error) {
        console.error('Error sending email:', error);
    }
};

const createOrder = async (req, res) => {
    try {
        const userId = req.user._id;
        const sessionId = req.headers['session-id'];
        
        // Get user's cart
        const cart = await Cart.findOne({
            $or: [
                { user: userId },
                { sessionId: sessionId },
            ],
        }).populate('items.product');
        
        if (!cart || cart.items.length === 0) {
            return res.status(400).json({ message: 'Cart is empty' });
        }
        
        // Calculate total and prepare order items
        let totalPrice = 0;
        const orderItems = [];
        
        for (const item of cart.items) {
            const product = item.product;
            const itemTotal = product.price * item.quantity;
            totalPrice += itemTotal;
            
            orderItems.push({
                product: product._id,
                name: product.name,
                size: item.size,
                quantity: item.quantity,
                price: product.price,
            });
        }
        
        // Create order
        const order = await Order.create({
            user: userId,
            items: orderItems,
            totalPrice,
            orderId: generateOrderId(),
        });
        
        // Clear the cart
        cart.items = [];
        await cart.save();
        
        // Send confirmation email
        await sendOrderEmail(req.user.email, order);
        
        res.status(201).json({
            message: 'Order created successfully',
            order,
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getOrders = async (req, res) => {
    try {
        const orders = await Order.find({ user: req.user._id }).sort('-orderDate');
        res.json(orders);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = { createOrder, getOrders };