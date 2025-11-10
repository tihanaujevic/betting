import { getTopOffersService, getMatchesBySport } from "../services/match.js";

export async function getTopOffersController(req, res) {
  try {
    const data = await getTopOffersService();
    return res.status(200).json(data);
  } catch (err) {
    console.error("getTopOffersController error:", err);
    return res.status(500).json({ error: "Server error" });
  }
}

export async function listMatchesBySport(req, res) {
  try {
    const { sportId } = req.params;

    const matches = await getMatchesBySport(sportId);
    res.json(matches);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: true, message: "Server error" });
  }
}
