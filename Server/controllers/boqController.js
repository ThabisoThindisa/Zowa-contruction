const { pool } = require("../config/db");

const AddServiceRequest = async (req, res) => {

    let connection;

    try {

        const {
            ProjectID,
            RequestTitle,
            RequestDescription,
            RequestLocation,
            RequestDate,
            services
        } = req.body;

        const user_id = req.user.user_id;

        // Validate required fields
        if (
            !user_id ||
            !RequestTitle ||
            !RequestDescription ||
            !RequestLocation ||
            !Array.isArray(services) ||
            services.length === 0
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required information."
            });
        }

        // Validate service IDs
        const serviceIds = services.map(
            service => Number(service.service_id)
        );

        if (
            serviceIds.some(id => !Number.isInteger(id) || id <= 0) ||
            new Set(serviceIds).size !== serviceIds.length
        ) {
            return res.status(400).json({
                success: false,
                message: "Invalid or duplicate services selected."
            });
        }

        connection = await pool.getConnection();

        try {

            await connection.beginTransaction();

            // 1. Validate services
            const [validServices] = await connection.query(
                "SELECT service_id FROM services " +
                "WHERE service_status = 'Active' " +
                "AND service_id IN (?)",
                [serviceIds]
            );

            if (validServices.length !== serviceIds.length) {
                throw new Error(
                    "One or more services are invalid or inactive."
                );
            }

            // 2. Insert service request
            const Request_sql =
                "INSERT INTO servicerequests " +
                "(user_id, ProjectID, RequestTitle, RequestDescription, RequestLocation, RequestDate, RequestStatus) " +
                "VALUES (?, ?, ?, ?, ?, ?, ?)";

            const [requestResult] = await connection.query(
                Request_sql,
                [
                    user_id,
                    ProjectID || null,
                    RequestTitle,
                    RequestDescription,
                    RequestLocation,
                    RequestDate || new Date(),
                    "Pending"
                ]
            );

            const requestId = requestResult.insertId;

            // 3. Insert selected services
            const service_sql =
                "INSERT INTO servicerequest_items " +
                "(RequestID, service_id) " +
                "VALUES (?, ?)";

            for (const serviceId of serviceIds) {

                await connection.query(
                    service_sql,
                    [requestId, serviceId]
                );

            }

            // 4. Commit transaction
            await connection.commit();

            return res.status(201).json({
                success: true,
                message: "Service request submitted successfully.",
                RequestID: requestId
            });

        } catch (error) {

            await connection.rollback();
            throw error;

        } finally {

            connection.release();

        }

    } catch (error) {

        console.error("Service request error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to submit service request.",
            error: error.message
        });

    }
};

const GetAllBOQ_byID = async (req, res) => {
    const { userId } = req.params;

  if (req.auth.userId !== userId) {
    return res.status(403).json({
      success: false,
      message: "You can only view your own profile."
    });
  }

  try {
    const [requestRows] = await pool.query(
      `SELECT sr.RequestID, sr.service_id, sr.RequestTitle,
              sr.RequestDescription, sr.RequestLocation, sr.RequestDate,
              sr.RequestStatus, s.service_name, s.service_description,
              s.service_category
       FROM servicerequests AS sr
       LEFT JOIN services AS s ON s.service_id = sr.service_id
       WHERE sr.user_id = ?
       ORDER BY sr.RequestID DESC`,
      [userId]
    );

    return res.status(200).json({
      success: true,
      data: requestRows
    });
  } catch (error) {
    console.error("Service request retrieval failed:", error);
    return res.status(500).json({
      success: false,
      message: "Failed to retrieve service requests."
    });
  }
};


module.exports = {
    AddServiceRequest,
    GetAllBOQ_byID
};