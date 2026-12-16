const { pool } = require("../config/db");

const GetAllHeavyVehicles = async (req, res) => {
    try {

        const sql =
            "SELECT h.VehicleRequestID, h.user_id, " +
            "u.u_first_name, u.u_last_name, h.ProjectID, " +
            "h.VehicleType, h.MachineryDescription, " +
            "h.Quantity, h.RatePerDay, h.RequestPurpose, " +
            "h.WorkLocation, h.RequiredStartDate, " +
            "h.RequiredEndDate, h.RequestStatus, h.RequestDate " +
            "FROM heavyvehiclerequests h " +
            "INNER JOIN users u ON h.user_id = u.user_id " +
            "ORDER BY h.VehicleRequestID DESC";

        const [vehicles] = await pool.query(sql);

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