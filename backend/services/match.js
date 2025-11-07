import Match from "../db/models/match.js";
import Odd from "../db/models/odd.js";

export async function getTopOffersService() {
  const matches = await Match.find({ topOffer: true }).lean();

  // attach odds for each match
  for (let m of matches) {
    m.odds = await Odd.find({ matchId: m._id }).lean();
  }

  return matches;
}
