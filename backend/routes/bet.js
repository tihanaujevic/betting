import express from "express";
import { placeBetController } from "../controllers/bet.js";

const router = express.Router();

router.post("/", placeBetController);

export default router;