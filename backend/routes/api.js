import express from "express";

import sportRoutes from "./sport.js";

const router = express.Router();

router.use("/sport", sportRoutes);

export default router;
