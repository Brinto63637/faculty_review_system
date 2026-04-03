import express from "express";
import { showFacultyForm, createFaculty } from "../controllers/faculty.controller.js";
import { isAuthenticated } from "../middlewares/auth.middleware.js";
import { isAdmin } from "../middlewares/role.middleware.js";

const router = express.Router();


router.get("/add-faculty", isAuthenticated, isAdmin, showFacultyForm);
router.post("/add-faculty", isAuthenticated, isAdmin, createFaculty);

export default router;
