
const { pool } = require("../config/db");

const GetAllProjects = async (req, res) => {
    try {
        const [projects] = await pool.query(
            "SELECT * FROM projects ORDER BY ProjectID DESC"
        );

        res.status(200).json({
            success: true,
            count: projects.length,
            data: projects
        });

    } catch (error) {
        console.error("Error retrieving projects:", error);

        res.status(500).json({
            success: false,
            message: "Failed to retrieve projects"
        });
    }
};


module.exports = {
    GetAllProjects
};
