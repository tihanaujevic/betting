import mongoose from "mongoose";

const WalletSchema = new mongoose.Schema({
  balance: { type: Number, required: true, default: 0 },
  history: [
    {
      type: { type: String, enum: ["deposit", "bet"], required: true },
      amount: { type: Number, required: true },
      date: { type: Date, default: Date.now },
    }
  ]
});

export default mongoose.model("Wallet", WalletSchema);
