import { getTopOffersService } from "../services/match.js";

export async function getTopOffersController(req, res) {
  try {
    const data = await getTopOffersService();
    return res.status(200).json(data);
  } catch (err) {
    console.error("getTopOffersController error:", err);
    return res.status(500).json({ error: "Server error" });
  }
}
