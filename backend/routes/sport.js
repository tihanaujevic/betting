import express from "express";
import { getSportsController } from "../controllers/sport.js";

const router = express.Router();
router.get("/", getSportsController);

export default router;