// Testing the VoltMart Cart Service CI/CD pipeline
require("dotenv").config();

const express = require("express");
const app = express();
const cors = require("cors");
const mongoose = require("mongoose");
const Cart = require("./model/cart");

// Environment configuration
const PORT = process.env.PORT || 3002;

const PRODUCT_SERVICE_URL =
    process.env.PRODUCT_SERVICE_URL || "http://localhost:3001";

app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

// Health check
app.get("/health", (req, res) => {
    res.json({
        service: "cart-service",
        status: "healthy"
    });
});

// Get cart
app.get("/cart/:userId", async (req, res) => {
    try {
        const { userId } = req.params;
        const cart = await Cart.findOne({ userId });

        const items = cart?.items || [];

        const totalItemCount = items.reduce((sum, item) => {
            return sum + item.quantity;
        }, 0);

        const totalItemPrice = items.reduce((sum, item) => {
            return sum + (item.quantity * item.price);
        }, 0);

        res.json({ items, totalItemCount, totalItemPrice });

    } catch (e) {
        console.log(e);
        res.status(500).json({
            message: "error"
        });
    }
});

// Add product to cart
app.post("/cart/:userId/items", async (req, res) => {
    try {
        const { userId } = req.params;
        const { productId, quantity } = req.body;

        if (!Number.isInteger(quantity) || quantity < 1) {
            return res.status(400).json({
                message: "quantity must be a positive integer"
            });
        }

        const response = await fetch(
            `${PRODUCT_SERVICE_URL}/products/${productId}`
        );

        if (!response.ok) {
            return res.status(404).json({
                message: "Product not found or not available"
            });
        }

        const product = await response.json();
        const { id, name, price, image, category } = product;

        let cart = await Cart.findOne({ userId });

        if (!cart) {
            cart = new Cart({
                userId,
                items: []
            });
        }

        const cartItem = cart.items;

        const existingItem = cartItem.find(
            item => item.id === Number(productId)
        );

        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            cartItem.push({
                id,
                name,
                price,
                image,
                category,
                quantity
            });
        }

        await cart.save();

        res.json({ message: "added to cart" });

    } catch (e) {
        console.log(e);
        res.status(500).json({
            message: "Failed to add product to cart"
        });
    }
});

// Remove individual product from cart
app.delete("/cart/:userId/items/:productId", async (req, res) => {
    try {
        const { userId, productId } = req.params;

        const cart = await Cart.findOne({ userId });

        if (!cart) {
            return res.status(404).json({
                message: "product not found"
            });
        }

        const cartItem = cart.items;

        const existingItem = cartItem.find(
            item => item.id === Number(productId)
        );

        if (!existingItem) {
            return res.status(404).json({
                message: "item not found in cart"
            });
        }

        cart.items = cartItem.filter(
            item => item.id !== Number(productId)
        );

        await cart.save();

        res.json({ message: "item removed from cart" });

    } catch (e) {
        console.log(e);
        res.status(500).json({
            message: "Failed to remove product from cart"
        });
    }
});

// Update product quantity
app.patch("/cart/:userId/items/:productId", async (req, res) => {
    try {
        const { userId, productId } = req.params;
        const { quantity } = req.body;

        const cart = await Cart.findOne({ userId });

        if (!cart) {
            return res.status(404).json({
                message: "cart not found"
            });
        }

        const cartItem = cart.items;

        const existingItem = cartItem.find(
            item => item.id === Number(productId)
        );

        if (!existingItem) {
            return res.status(404).json({
                message: "item not found in cart"
            });
        }

        if (!Number.isInteger(quantity) || quantity < 1) {
            return res.status(400).json({
                message: "quantity must be a positive integer"
            });
        }

        existingItem.quantity = quantity;

        await cart.save();

        return res.json({
            message: "item quantity updated",
            item: existingItem
        });

    } catch (e) {
        console.log(e);
        res.status(500).json({
            message: "Failed to update item quantity"
        });
    }
});

// Clear entire cart
app.delete("/cart/:userId/items", async (req, res) => {
    try {
        const { userId } = req.params;

        const cart = await Cart.findOne({ userId });

        if (!cart) {
            return res.status(404).json({
                message: "cart not found"
            });
        }

        cart.items = [];

        await cart.save();

        return res.json({
            message: "cart cleared successfully"
        });

    } catch (e) {
        console.log(e);
        res.status(500).json({
            message: "Failed to clear cart"
        });
    }
});

// Connect to MongoDB and start server
async function startServer() {
    try {
        const mongoUsername = encodeURIComponent(
            process.env.MONGO_USERNAME
        );

        const mongoPassword = encodeURIComponent(
            process.env.MONGO_PASSWORD
        );

        const mongoURI =
            `mongodb://${mongoUsername}:${mongoPassword}` +
            `@${process.env.MONGO_HOST}:${process.env.MONGO_PORT}` +
            `/${process.env.MONGO_DATABASE}?authSource=admin`;

        await mongoose.connect(mongoURI);

        console.log("Connected to MongoDB");

        app.listen(PORT, "0.0.0.0", () => {
            console.log(`Cart Service running on port ${PORT}`);
        });

    } catch (error) {
        console.error("MongoDB connection failed:", error.message);
        process.exit(1);
    }
}

module.exports = app;

if (require.main === module) {
    startServer();
}
