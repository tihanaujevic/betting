import mongoose from "mongoose";

const MatchSchema = new mongoose.Schema(
  {
    sportId: { type: mongoose.Schema.Types.ObjectId, ref: "Sport", required: true },
    home: { type: String, required: true },
    away: { type: String, required: true },
    kickoff: { type: Date, required: true },
    topOffer: { type: Boolean, default: false, index: true },
    result: { type: String, default: null },
    status: { type: String, enum: ["scheduled", "live", "finished"], default: "scheduled" }
  },
  { timestamps: true }
);

export default mongoose.model("Match", MatchSchema);
