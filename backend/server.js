import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import api from "./routes/api.js";
import "./db/connection.js";
import { simulateMatchWorker } from "./controllers/match.js";

dotenv.config({ path: "./config.env" });

const PORT = process.env.PORT || 3001;
const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", api);

app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});

simulateMatchWorker();