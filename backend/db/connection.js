import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config({ path: "./config.env" });

const uri = process.env.ATLAS_URI || "";

try {
  await mongoose.connect(uri, {
    dbName: "betting"
  });
  console.log("Connected to MongoDB");
} catch (err) {
  console.error("MongoDB connection error:", err);
}

export default mongoose;
