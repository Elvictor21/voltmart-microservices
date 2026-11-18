const express = require("express");
const { sampleProducts } = require("./products.js");


const app = express();

app.use(express.json());

// 1. Get all products
app.get("/products", (req, res) => {
    res.json(sampleProducts);
});

// 2. Get featured products (MOVED ABOVE :id)
app.get("/products/featured", (req, res) => {
    const featuredProducts = sampleProducts.filter(
        (product) => product.isFeatured
    );

    res.json(featuredProducts);
});

// 3. Get one product by ID (MOVED BELOW specific routes)
app.get("/products/:id", (req, res) => {
    const product = sampleProducts.find(
        (item) => item.id === Number(req.params.id)
    );

    if (!product) {
        return res.status(404).json({
            message: "Product not found or not available"
        });
    }

    res.json(product);
});

app.listen(3001, () => {
    console.log("Product Service running on port 3001");
});
