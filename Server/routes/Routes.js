
const express = require("express");

const { getServices } = require("../controllers/serviceController");
const { GetAllProjects } = require("../controllers/projectController");
const { GetAllHeavyVehicles } = require("../controllers/vehicleController");
const { login, register } = require("../controllers/authController");

const router = express.Router();

router.get("/services", getServices);
router.get("/projects", GetAllProjects);
router.get("/heavyvehiclerequests", GetAllHeavyVehicles);
router.post("/auth/register", register);
router.post("/auth/login", login);

module.exports = router;
