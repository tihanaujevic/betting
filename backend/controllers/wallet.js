import { getWalletService, depositWalletService } from "../services/wallet.js";

export async function getWalletController(req, res) {
  try {
    const wallet = await getWalletService();
    res.status(200).json(wallet);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}

export async function depositWalletController(req, res) {
  try {
    const { amount } = req.body;
    const wallet = await depositWalletService(Number(amount));
    res.status(200).json(wallet);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
}
