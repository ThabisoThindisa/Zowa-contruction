
const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { connectDB } = require("./config/db");
const { initializeAuthTable } = require("./controllers/authController");

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: "20kb" }));
app.use(express.urlencoded({ extended: true }));

// Test route
app.get("/", (req, res) => {
    res.json({
        message: "Zowa CivilWorks API is running!"
    });
});

// Start server
const PORT = process.env.PORT || 5000;

const startServer = async () => {
    try {
        if (!process.env.JWT_SECRET || Buffer.byteLength(process.env.JWT_SECRET, "utf8") < 32) {
            throw new Error("JWT_SECRET must be configured with at least 32 characters.");
        }
        await connectDB();
        await initializeAuthTable();

        app.listen(PORT, () => {
            console.log(`Server running on http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error("Server startup failed:", error.message);
        process.exit(1);
    }
};
const serviceRoutes = require("./controllers/serviceRoutes");
const projectRoutes = require("./controllers/projectRoutes");
const authRoutes = require("./controllers/authRoutes");

//use route from the controller file
app.use("/api/services", serviceRoutes);
app.use("/api/projects", projectRoutes);
app.use("/api/auth", authRoutes);

startServer();
