
const express = require("express");

const { getServices } = require("../controllers/serviceController");
const { GetAllProjects } = require("../controllers/projectController");
const { GetAllHeavyVehicles } = require("../controllers/vehicleController");
const { login, register, GetIndividualUser } = require("../controllers/authController");
const { AddQuery } = require("../controllers/queryController");
const { authenticateToken } = require("../middleware/authMiddleware");
const { AddServiceRequest,GetAllBOQ_byID } = require("../controllers/boqController");

const router = express.Router();

router.get("/services", getServices);
router.get("/projects", GetAllProjects);
router.get("/vehicles", GetAllHeavyVehicles);
router.post("/auth/register", register);
router.post("/auth/login", login);
router.post("/upload/contact", AddQuery);
router.post("/servicerequests", authenticateToken, AddServiceRequest);
router.get("/boq/:userId", authenticateToken, GetAllBOQ_byID);
router.get("/users/:userId", authenticateToken, GetIndividualUser);


module.exports = router;
