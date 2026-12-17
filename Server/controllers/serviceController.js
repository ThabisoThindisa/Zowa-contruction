
const { pool } = require("../config/db");

const getServices = async (req, res) => {

    const Service_sql ="SELECT * FROM Services";
    try {
        const [rows] = await pool.query(Service_sql);

        res.status(200).json(rows);

    } catch (error) {
        res.status(500).json({
            message: "Failed to retrieve services",
            error: error.message
        });
    }
};

module.exports = { getServices };
