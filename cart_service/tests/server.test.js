
const request = require("supertest");
const app = require("../server");
const Cart = require("../model/cart");

describe("Cart Service Tests", () => {

    // Test 1: Health Check
    test("should return healthy status", async () => {
        const response = await request(app).get("/health");

        expect(response.status).toBe(200);

        expect(response.body).toEqual({
            service: "cart-service",
            status: "healthy"
        });
    });


    // Test 2: Get User's Cart
    test("should return a user's cart", async () => {
        jest.spyOn(Cart, "findOne").mockResolvedValue({
            items: [
                {
                    id: 1,
                    name: "SonicPro Headphones",
                    price: 100,
                    quantity: 2
                },
                {
                    id: 2,
                    name: "Wireless Mouse",
                    price: 50,
                    quantity: 1
                }
            ]
        });

        try {
            const response = await request(app).get("/cart/test-user");

            expect(response.status).toBe(200);
            expect(response.body.totalItemCount).toBe(3);
            expect(response.body.totalItemPrice).toBe(250);

        } finally {
            jest.restoreAllMocks();
        }
    });


    // Test 3: Add Product to Cart
    test("should add a product to a user's cart", async () => {
        const originalFetch = global.fetch;

        global.fetch = jest.fn().mockResolvedValue({
            ok: true,
            json: async () => ({
                id: 1,
                name: "SonicPro Headphones",
                price: 100,
                image: "headphones.jpg",
                category: "Audio"
            })
        });

        jest.spyOn(Cart, "findOne").mockResolvedValue(null);
        jest.spyOn(Cart.prototype, "save").mockResolvedValue();

        try {
            const response = await request(app)
                .post("/cart/test-user/items")
                .send({
                    productId: 1,
                    quantity: 2
                });

            expect(response.status).toBe(200);

            expect(response.body).toEqual({
                message: "added to cart"
            });

            expect(Cart.prototype.save).toHaveBeenCalledTimes(1);

        } finally {
            global.fetch = originalFetch;
            jest.restoreAllMocks();
        }
    });

    test("should reject an invalid quantity", async () => {
        const originalFetch = global.fetch;
        try{
           
            global.fetch = jest.fn();

        const response = await request(app)
            .post("/cart/test-user/items")
            .send({
                productId: 1,
                quantity: 0
            });
        
            expect(response.status).toBe(400);
            expect(response.body).toEqual({
                message: "quantity must be a positive integer"
            });
            expect(global.fetch).not.toHaveBeenCalled(); 
        } finally {
            global.fetch = originalFetch;
            jest.restoreAllMocks();
        }
    });

    test("should return 404 if product not found", async () => {
    const originalFetch = global.fetch;
    const findOneSpy = jest.spyOn(Cart, "findOne");

    try {
        global.fetch = jest.fn().mockResolvedValue({
            ok: false
        });

        const response = await request(app)
            .post("/cart/test-user/items")
            .send({
                productId: 999,
                quantity: 1
            });

        expect(response.status).toBe(404);

        expect(response.body).toEqual({
            message: "Product not found or not available"
        });

        expect(global.fetch).toHaveBeenCalledTimes(1);
        expect(findOneSpy).not.toHaveBeenCalled();

    } finally {
        global.fetch = originalFetch;
        jest.restoreAllMocks();
    }
});
});
