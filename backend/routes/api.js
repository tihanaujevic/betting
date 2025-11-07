import express from "express";

import sportRoutes from "./sport.js";
import walletRoutes from "./wallet.js";
import matchRoutes from "./match.js";

const router = express.Router();

router.use("/sport", sportRoutes);
router.use("/wallet", walletRoutes);
router.use("/match", matchRoutes);

export default router;
