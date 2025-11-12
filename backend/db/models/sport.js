import mongoose from "mongoose";

const SportSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true }, // e.g. "Football"   
    betTypes: { type: [String], required: true, default: [] }, // e.g. ["1","X","2","1X","X2","12"]
  },
);

const allowedBetTypes = {
  Football: ["1", "X", "2", "1X", "X2", "12"],
  Tennis: ["1", "2"],
  Basketball: ["1", "2"],
};

SportSchema.path("betTypes").validate(function (betTypes) {
  const allowed = allowedBetTypes[this.name] || [];
  return betTypes.every(bt => allowed.includes(bt));
}, "Invalid bet type for this sport");


export default mongoose.model("Sport", SportSchema);