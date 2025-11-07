import mongoose from "mongoose";

const WalletSchema = new mongoose.Schema({
  balance: { type: Number, required: true, default: 0 }
});

export default mongoose.model("Wallet", WalletSchema);
