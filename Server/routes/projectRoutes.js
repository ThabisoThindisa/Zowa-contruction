const express = require("express");
const router = express.Router();

const { GetAllProjects } = require("../controllers/projectController");

router.get("/", GetAllProjects);

module.exports = router;
