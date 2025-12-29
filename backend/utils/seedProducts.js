const mongoose = require('mongoose');
const Product = require('../models/Product');
const dotenv = require('dotenv');
dotenv.config();

const products = [
    {
        name: "Classic White T-Shirt",
        description: "100% Cotton, comfortable fit",
        price: 19.99,
        imageUrl: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400",
        category: "Men",
        sizes: ["S", "M", "L", "XL"],
    },
    {
        name: "Denim Jacket",
        description: "Modern fit denim jacket",
        price: 59.99,
        imageUrl: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400",
        category: "Men",
        sizes: ["M", "L", "XL"],
    },
    {
        name: "Black Jeans",
        description: "Slim fit black jeans",
        price: 49.99,
        imageUrl: "https://images.unsplash.com/photo-1542272604-787c3835535d?w-400",
        category: "Men",
        sizes: ["S", "M", "L"],
    },
    {
        name: "Floral Summer Dress",
        description: "Light and airy floral dress",
        price: 39.99,
        imageUrl: "https://images.unsplash.com/photo-1567095761054-7a02e69e5c43?w=400",
        category: "Women",
        sizes: ["S", "M", "L"],
    },
    {
        name: "Kids Hoodie",
        description: "Warm and cozy hoodie for kids",
        price: 29.99,
        imageUrl: "https://images.unsplash.com/photo-1558769132-cb1a40ed0ada?w=400",
        category: "Kids",
        sizes: ["S", "M"],
    },
    // Add 15 more products here (total 20)
    {
        name: "Striped Polo Shirt",
        description: "Casual striped polo shirt",
        price: 34.99,
        imageUrl: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=400",
        category: "Men",
        sizes: ["M", "L", "XL"],
    },
    {
        name: "Winter Coat",
        description: "Heavy winter coat with insulation",
        price: 129.99,
        imageUrl: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400",
        category: "Women",
        sizes: ["S", "M", "L", "XL"],
    },
    // ... add more products
    

 
    // 1-5 (Existing)
    {
        name: "Classic White T-Shirt",
        description: "100% Cotton, comfortable fit for everyday wear",
        price: 19.99,
        imageUrl: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400",
        category: "Men",
        sizes: ["S", "M", "L", "XL"],
    },
    {
        name: "Denim Jacket",
        description: "Modern fit denim jacket with metal buttons",
        price: 59.99,
        imageUrl: "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400",
        category: "Men",
        sizes: ["M", "L", "XL"],
    },
    {
        name: "Black Jeans",
        description: "Slim fit black jeans, perfect for casual outings",
        price: 49.99,
        imageUrl: "https://images.unsplash.com/photo-1542272604-787c3835535d?w=400",
        category: "Men",
        sizes: ["S", "M", "L"],
    },
    {
        name: "Floral Summer Dress",
        description: "Light and airy floral dress with spaghetti straps",
        price: 39.99,
        imageUrl: "https://images.unsplash.com/photo-1567095761054-7a02e69e5c43?w=400",
        category: "Women",
        sizes: ["S", "M", "L"],
    },
    {
        name: "Kids Hoodie",
        description: "Warm and cozy hoodie for kids with front pocket",
        price: 29.99,
        imageUrl: "https://images.unsplash.com/photo-1558769132-cb1a40ed0ada?w=400",
        category: "Kids",
        sizes: ["S", "M"],
    },
    // 6-10
    {
        name: "Striped Polo Shirt",
        description: "Casual striped polo shirt for men",
        price: 34.99,
        imageUrl: "https://images.unsplash.com/photo-1586790170083-2f9ceadc732d?w=400",
        category: "Men",
        sizes: ["M", "L", "XL"],
    },
    {
        name: "Winter Coat",
        description: "Heavy winter coat with insulation and fur hood",
        price: 129.99,
        imageUrl: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=400",
        category: "Women",
        sizes: ["S", "M", "L", "XL"],
    },
    {
        name: "Cargo Shorts",
        description: "Men's cargo shorts with multiple pockets",
        price: 39.99,
        imageUrl: "https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?w=400",
        category: "Men",
        sizes: ["S", "M", "L", "XL"],
    },
    {
        name: "Evening Gown",
        description: "Elegant evening gown for special occasions",
        price: 89.99,
        imageUrl: "https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=400",
        category: "Women",
        sizes: ["S", "M", "L"],
    },
    {
        name: "Kids Sneakers",
        description: "Comfortable sneakers for active kids",
        price: 44.99,
        imageUrl: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400",
        category: "Kids",
        sizes: ["S", "M"],
    },
    // 11-15
    {
        name: "Leather Belt",
        description: "Genuine leather belt with metal buckle",
        price: 24.99,
        imageUrl: "https://images.unsplash.com/photo-1522338242990-e8a0c5b8e6b1?w=400",
        category: "Men",
        sizes: ["M", "L", "XL"],
    },
    {
        name: "Yoga Pants",
        description: "Stretchy yoga pants for women with high waist",
        price: 34.99,
        imageUrl: "https://images.unsplash.com/photo-1583873335028-1862d7b02a31?w=400",
        category: "Women",
        sizes: ["S", "M", "L"],
    },
    {
        name: "Graphic T-Shirt",
        description: "Cotton graphic tee with cool print",
        price: 22.99,
        imageUrl: "https://images.unsplash.com/photo-1574180045827-681f8a1a9622?w=400",
        category: "Men",
        sizes: ["S", "M", "L", "XL"],
    },
    {
        name: "Knit Sweater",
        description: "Warm knit sweater for cold days",
        price: 49.99,
        imageUrl: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400",
        category: "Women",
        sizes: ["S", "M", "L"],
    },
    {
        name: "Kids Backpack",
        description: "Colorful backpack for school or travel",
        price: 29.99,
        imageUrl: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400",
        category: "Kids",
        sizes: ["One Size"],
    },
    // 16-20
    {
        name: "Formal Shirt",
        description: "Crisp formal shirt for office wear",
        price: 44.99,
        imageUrl: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400",
        category: "Men",
        sizes: ["S", "M", "L", "XL"],
    },
    {
        name: "Maxi Dress",
        description: "Long maxi dress with floral pattern",
        price: 54.99,
        imageUrl: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400",
        category: "Women",
        sizes: ["S", "M", "L"],
    },
    {
        name: "Kids Raincoat",
        description: "Waterproof raincoat with hood",
        price: 39.99,
        imageUrl: "https://images.unsplash.com/photo-1591047598421-4658fe82a57d?w=400",
        category: "Kids",
        sizes: ["S", "M"],
    },
    {
        name: "Sports Jersey",
        description: "Breathable sports jersey for workouts",
        price: 32.99,
        imageUrl: "https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?w=400",
        category: "Men",
        sizes: ["M", "L", "XL"],
    },
    {
        name: "Lace Top",
        description: "Elegant lace top for women",
        price: 37.99,
        imageUrl: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=400",
        category: "Women",
        sizes: ["S", "M", "L"],
    },
    {
        name: "Kids Jeans",
        description: "Durable jeans for kids with adjustable waist",
        price: 34.99,
        imageUrl: "https://images.unsplash.com/photo-1582418702059-97ebafb35d09?w=400",
        category: "Kids",
        sizes: ["S", "M"],
    }
];

const seedProducts = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        
        // Clear existing products
        await Product.deleteMany({});
        console.log('Products cleared');
        
        // Insert new products
        await Product.insertMany(products);
        console.log(`✅ ${products.length} products added successfully`);
        
        // Show summary
        console.log('\n📊 Product Summary:');
        console.log(`👕 Men: ${products.filter(p => p.category === 'Men').length} items`);
        console.log(`👚 Women: ${products.filter(p => p.category === 'Women').length} items`);
        console.log(`🧒 Kids: ${products.filter(p => p.category === 'Kids').length} items`);
        console.log(`💰 Price Range: $${Math.min(...products.map(p => p.price))} - $${Math.max(...products.map(p => p.price))}`);
        
        process.exit();
    } catch (error) {
        console.error('❌ Error seeding products:', error);
        process.exit(1);
    }
};

seedProducts();