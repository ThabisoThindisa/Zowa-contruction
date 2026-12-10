const express = require("express");
const router = express.Router();

const { GetAllProjects } = require("./projectController");

router.get("/", GetAllProjects);

module.exports = router;
