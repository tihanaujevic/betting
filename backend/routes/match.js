import express from "express";
import { getTopOffersController } from "../controllers/match.js";

const router = express.Router();

router.get("/top", getTopOffersController);

export default router;
