const { pool } = require("../config/db");

const initializeContactMessagesTable = async () => {
    await pool.query(`
        CREATE TABLE IF NOT EXISTS contact_messages (
            id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
            name VARCHAR(100) NOT NULL,
            email VARCHAR(254) NOT NULL,
            subject VARCHAR(200) NOT NULL,
            message TEXT NOT NULL,
            created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
            PRIMARY KEY (id)
        ) ENGINE=InnoDB
    `);
};

const AddQuery = async (req, res) => {
    try {
        const { name, email, subject, message } = req.body;
        const sql =
            "INSERT INTO queries " +
            "(user_name, user_email, query_subject, query_message) " +
            "VALUES (?, ?, ?, ?)";

        const values = [
            name,
            email,
            subject,
            message
        ];

        const [result] = await pool.query(sql, values);

        res.status(201).json({
            success: true,
            message: "Contact enquiry submitted successfully",
            contact_id: result.insertId
        });
    } catch (error) {
        console.error("Contact enquiry submission failed:", error);
        res.status(500).json({
            success: false,
            message: "Failed to submit contact enquiry"
        });

    }
};

module.exports = {
    initializeContactMessagesTable,
    AddQuery
};