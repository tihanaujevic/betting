import mongoose from "mongoose";

const SportSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true }, // e.g. "Football"   
    betTypes: { type: [String], required: true, default: [] }, // e.g. ["1","X","2","1X","X2","12"]
  },
);

export default mongoose.model("Sport", SportSchema);
