import { getTopOffersService, getMatchesBySport, simulateMatch } from "../services/match.js";
import Match from "../db/models/match.js";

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

export async function simulateMatchWorker() {
  setInterval(async () => {
    const now = new Date();
    const matchesToSimulate = await Match.find({ kickoff: { $lte: now }, result: null });
    for (const m of matchesToSimulate) {
      await simulateMatch(m._id);
      console.log(`Simulated result for ${m.home} vs ${m.away}`);
    }
  }, 60 * 1000);
}
