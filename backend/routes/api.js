import express from "express";

import sportRoutes from "./sport.js";
import walletRoutes from "./wallet.js";
import matchRoutes from "./match.js";
import betRoutes from "./bet.js";

const router = express.Router();

router.use("/sport", sportRoutes);
router.use("/wallet", walletRoutes);
router.use("/match", matchRoutes);
router.use("/bet", betRoutes);

export default router;
