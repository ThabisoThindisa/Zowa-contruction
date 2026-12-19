const { pool } = require("../config/db");

const GetAllHeavyVehicles = async (req, res) => {
    try {
        const Vehicle_Sql = "SELECT * FROM vehicles";
        const [vehicles] = await pool.query(Vehicle_Sql);

        res.status(200).json({
            success: true,
            count: vehicles.length,
            data: vehicles
        });

    } catch (error) {
        console.error("Error retrieving heavy vehicles:", error);

        res.status(500).json({
            success: false,
            message: "Failed to retrieve vehicles"
        });
    }
};

module.exports = {
    GetAllHeavyVehicles
};