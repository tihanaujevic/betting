import mongoose from "mongoose";

const WalletSchema = new mongoose.Schema({
  balance: { type: Number, required: true, default: 0 },
  history: [
    {
      type: { type: String, enum: ["deposit", "bet", "win"], required: true },
      amount: { type: Number, required: true },
      date: { type: Date, default: Date.now },
      details: { type: String },
      betId: { type: mongoose.Schema.Types.ObjectId, ref: "Bet" }
    }
  ]
});

export default mongoose.model("Wallet", WalletSchema);
