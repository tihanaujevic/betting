import mongoose from "mongoose";

const SelectionSchema = new mongoose.Schema(
  {
    match: { type: mongoose.Schema.Types.ObjectId, ref: "Match", required: true },
    odd: { type: mongoose.Schema.Types.ObjectId, ref: "Odd", required: true },
    type: { type: String, required: true },
    oddValue: { type: Number, required: true }
  },
  { _id: false }
);

const TicketSchema = new mongoose.Schema({
  time: { type: Date, default: () => new Date() },
  selections: { type: [SelectionSchema], default: [] },
  stake: { type: Number, required: true },
  handlingFee: { type: Number, required: true },
  totalOdds: { type: Number, required: true },
  potentialPayout: { type: Number, required: true },
  status: { type: String, default: "placed" }
});

export default mongoose.model("Ticket", TicketSchema);
