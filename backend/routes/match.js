import express from "express";
import { getTopOffersController, listMatchesBySport } from "../controllers/match.js";

const router = express.Router();

router.get("/top", getTopOffersController);
router.get("/sport/:sportId", listMatchesBySport);

export default router;
