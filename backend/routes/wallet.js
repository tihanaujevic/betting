import express from "express";
import { getWalletController, depositWalletController } from "../controllers/wallet.js";

const router = express.Router();

router.get("/", getWalletController);
router.post("/deposit", depositWalletController);

export default router;
