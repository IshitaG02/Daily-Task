
const express = require("express");
const { randomUUID } = require("crypto");

const app = express();
const PORT = 3000;

// 1. Parse JSON data
app.use(express.json());

// 2. Custom Middleware - Request Logger
app.use((req, res, next) => {
    const requestId = randomUUID();

    req.requestId = requestId;

    console.log(
        `[${requestId}] ${req.method} ${req.originalUrl}`
    );

    res.setHeader("X-Request-ID", requestId);

    next();
});

// 3. Inventory data
let inventory = [
    {
        id: 1,
        product: "Laptop",
        stock: 20,
        threshold: 5,
        supplier: "ABC Suppliers"
    },
    {
        id: 2,
        product: "Mouse",
        stock: 3,
        threshold: 10,
        supplier: "XYZ Suppliers"
    },
    {
        id: 3,
        product: "Keyboard",
        stock: 15,
        threshold: 5,
        supplier: "Tech Suppliers"
    }
];

// 4. Home route
app.get("/", (req, res) => {
    res.send("Inventory Manager API is running!");
});

// 5. GET inventory
app.get("/inventory", (req, res) => {
    res.status(200).json({
        success: true,
        data: inventory
    });
});

// 6. Validation Middleware
function validateInventory(req, res, next) {
    const { product, stock, threshold, supplier } = req.body || {};

    if (
        product === undefined ||
        stock === undefined ||
        threshold === undefined ||
        supplier === undefined
    ) {
        const error = new Error("All fields are required");
        error.statusCode = 400;
        return next(error);
    }

    if (
        typeof product !== "string" ||
        product.trim() === "" ||
        typeof supplier !== "string" ||
        supplier.trim() === ""
    ) {
        const error = new Error(
            "Product and supplier must be valid text"
        );
        error.statusCode = 400;
        return next(error);
    }

    if (
        !Number.isInteger(stock) ||
        !Number.isInteger(threshold) ||
        stock < 0 ||
        threshold < 0
    ) {
        const error = new Error(
            "Stock and threshold must be non-negative integers"
        );
        error.statusCode = 400;
        return next(error);
    }

    req.validatedInventory = {
        product: product.trim(),
        stock,
        threshold,
        supplier: supplier.trim()
    };

    next();
}

// 7. POST inventory
app.post("/inventory", validateInventory, (req, res) => {
    const { product, stock, threshold, supplier } =
        req.validatedInventory;

    const newItem = {
        id: inventory.length + 1,
        product,
        stock,
        threshold,
        supplier
    };

    inventory.push(newItem);

    const needsReplenishment = stock < threshold;

    res.status(201).json({
        success: true,
        message: "Inventory item added successfully",
        data: newItem,
        needsReplenishment,
        recommendation: needsReplenishment
            ? "Contact supplier for stock replenishment"
            : "Stock level is sufficient"
    });
});

// 8. Handle unknown routes
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});

// 9. Centralized Error Handler
app.use((err, req, res, next) => {
    console.error(
        `[${req.requestId || "No ID"}] Error:`,
        err.message
    );

    res.status(err.statusCode || err.status || 500).json({
        success: false,
        requestId: req.requestId,
        message: err.statusCode || err.status
            ? err.message
            : "Internal Server Error"
    });
});

// 10. Start server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
