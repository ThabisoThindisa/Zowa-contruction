
const { pool } = require("../config/db");

const GetAllProjects = async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT * FROM Projects ORDER BY ProjectID DESC;");

    return res.status(200).json({
      success: true,
      data: rows
    });

  } catch (error) {
    console.error("GetAllProjects Error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to retrieve projects."
    });
  }
};

module.exports = { GetAllProjects };
