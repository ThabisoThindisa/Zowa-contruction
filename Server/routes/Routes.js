
import express from "express";
import { GetAllProjects } from "../controllers/projectController.js";

const router = express.Router();

// Retrieve all projects
router.get("/", GetAllProjects);

export default router;
