
const { pool } = require("../config/db");

const getServices = async (req, res) => {
    try {
        const [rows] = await pool.query(`
            SELECT *
            FROM Services
            WHERE IsActive = 1
        `);

        res.status(200).json(rows);

    } catch (error) {
        res.status(500).json({
            message: "Failed to retrieve services",
            error: error.message
        });
    }
};

module.exports = { getServices };
