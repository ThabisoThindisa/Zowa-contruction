
const sql = require("mssql");
require("dotenv").config();

const config = {
    server: process.env.DB_SERVER || "localhost\\SQLEXPRESS",
    database: process.env.DB_NAME,
    driver: "msnodesqlv8",
    options: {
        trustedConnection: true,
        trustServerCertificate: true,
        encrypt: false
    }
};

const connectDB = async () => {
    try {
        await sql.connect(config);
        console.log("SQL Server connected successfully!");
    } catch (error) {
        console.error("Database connection failed:", error.message);
        throw error;
    }
};

module.exports = { sql, connectDB };
