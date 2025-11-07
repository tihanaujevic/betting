import { placeBetService } from "../services/bet.js";

export async function placeBetController(req, res) {
  try {
    const { stake, selections } = req.body;
    const bet = await placeBetService({ stake, selections });
    return res.status(201).json(bet);
  } catch (err) {
    console.error("placeBetController error:", err);
    return res.status(400).json({ error: err.message });
  }
}
