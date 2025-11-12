import mongoose from "mongoose";

const betSchema = new mongoose.Schema({
  stake: { type: Number, required: true },
  totalOdds: { type: Number, required: true },
  possibleWin: { type: Number, required: true },
  topOffer: { type: Boolean, default: false },
  selections: [
    { type: mongoose.Schema.Types.ObjectId, ref: "Odd", required: true }
  ],
  date: { type: Date, default: Date.now },
  walletId: { type: mongoose.Schema.Types.ObjectId, ref: "Wallet", required: true },
});

export default mongoose.model("Bet", betSchema);
