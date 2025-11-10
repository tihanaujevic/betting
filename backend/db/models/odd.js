import mongoose from "mongoose";

const OddSchema = new mongoose.Schema({
  matchId: { type: mongoose.Schema.Types.ObjectId, ref: "Match", required: true },
  type: { type: String, required: true },  // e.g. "1X"
  value:  { 
    type: Number, 
    default: null, // null = disabled odds
    min: [1.0, "Value must be ≥ 1.0"] 
  }   
});

export default mongoose.model("Odd", OddSchema);
