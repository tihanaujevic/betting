import Wallet from "../db/models/wallet.js";

export async function getWalletService() {
  let wallet = await Wallet.findOne().populate({
    path: "history.betId",
    populate: {
      path: "selections",
      populate: { path: "matchId" }
    }
  });
  if (!wallet) {
    wallet = await Wallet.create({ balance: 0, history: [] });
  }
  return wallet;
}

export async function depositWalletService(amount) {
  if (amount <= 0) throw new Error("Deposit amount must be positive");

  const wallet = await getWalletService();

  wallet.balance += amount;
  wallet.history.push({ type: "deposit", amount });
  await wallet.save();

  return wallet;
}
