import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import connectDB from "./config/db.config.js";
import categoryRouter from "./routers/category.router.js";
import productRouter from "./routers/product.router.js";
import userRouter from "./routers/user.router.js";
import cartRouter from "./routers/cart.router.js"

// Create Express application
const app = express();

// Middleware
app.use(express.json());
app.use(cookieParser());    
app.use(cors({ origin: ["http://localhost:5173", "http://localhost:3000"], credentials: true }));
app.use("/api/category", categoryRouter);
app.use("/api/product", productRouter);
app.use("/api/user", userRouter);
app.use("/api/cart", cartRouter);

// Connect Database and Start Server
const startServer = async () => {
    try {
        await connectDB();

        app.listen(process.env.PORT, () => {
            console.log(
                `Server running on port ${process.env.PORT}`
            );
        });

    } catch (error) {
        console.log("Server Error:", error.message);
        process.exit(1);
    }
};

// Test API
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Express Server is Running"
    });
});

startServer();