
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Service URLs
// Local defaults; OpenShift can override these with environment variables.
const PRODUCT_SERVICE_URL =
    process.env.PRODUCT_SERVICE_URL || "http://localhost:3001";

const CART_SERVICE_URL =
    process.env.CART_SERVICE_URL || "http://localhost:3002";

// Home route
app.get("/", (req, res) => {
    res.json({
        message: "E-commerce API Gateway is running"
    });
});

// ------------------------------------
// PRODUCT SERVICE ROUTES
// ------------------------------------

// Get all products
app.get("/api/products", async (req, res) => {
    try {
        const query = new URLSearchParams(req.query).toString();

        const url = `${PRODUCT_SERVICE_URL}/products${query ? `?${query}` : ""}`;

        const response = await fetch(url);
        const products = await response.json();

        res.status(response.status).json(products);
    } catch (error) {
        console.error("Product Service error:", error.message);

        res.status(502).json({
            message: "Product Service is unavailable"
        });
    }
});

// Get featured products
app.get("/api/products/featured", async (req, res) => {
    try {
        const response = await fetch(
            `${PRODUCT_SERVICE_URL}/products/featured`
        );

        const products = await response.json();

        res.status(response.status).json(products);
    } catch (error) {
        console.error("Product Service error:", error.message);

        res.status(502).json({
            message: "Product Service is unavailable"
        });
    }
});

// Get one product by ID
app.get("/api/products/:id", async (req, res) => {
    try {
        const response = await fetch(
            `${PRODUCT_SERVICE_URL}/products/${req.params.id}`
        );

        const product = await response.json();

        res.status(response.status).json(product);
    } catch (error) {
        console.error("Product Service error:", error.message);

        res.status(502).json({
            message: "Product Service is unavailable"
        });
    }
});

// ------------------------------------
// CART SERVICE PROXY
// ------------------------------------

async function forwardCartRequest(req, res, cartPath) {
    try {
        const options = {
            method: req.method,
            headers: {
                "Content-Type": "application/json"
            }
        };

        if (["POST", "PATCH"].includes(req.method)) {
            options.body = JSON.stringify(req.body);
        }

        const response = await fetch(
            `${CART_SERVICE_URL}${cartPath}`,
            options
        );

        const data = await response.json();

        res.status(response.status).json(data);
    } catch (error) {
        console.error("Cart Service error:", error.message);

        res.status(502).json({
            message: "Cart Service is unavailable"
        });
    }
}

// Get a user's cart
app.get("/api/cart/:userId", (req, res) => {
    forwardCartRequest(req, res, `/cart/${req.params.userId}`);
});

// Add an item to the cart
app.post("/api/cart/:userId/items", (req, res) => {
    forwardCartRequest(req, res, `/cart/${req.params.userId}/items`);
});

// Update an item's quantity
app.patch("/api/cart/:userId/items/:productId", (req, res) => {
    forwardCartRequest(
        req,
        res,
        `/cart/${req.params.userId}/items/${req.params.productId}`
    );
});

// Remove one item from the cart
app.delete("/api/cart/:userId/items/:productId", (req, res) => {
    forwardCartRequest(
        req,
        res,
        `/cart/${req.params.userId}/items/${req.params.productId}`
    );
});

// Clear the entire cart
app.delete("/api/cart/:userId/items", (req, res) => {
    forwardCartRequest(req, res, `/cart/${req.params.userId}/items`);
});

// Start the Gateway
const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`API Gateway running on port ${PORT}`);
});
