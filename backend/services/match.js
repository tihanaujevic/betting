import Match from "../db/models/match.js";
import Odd from "../db/models/odd.js";

export async function getTopOffersService() {
  const matches = await Match.find({ topOffer: true, kickoff: { $gt: new Date()} }).lean();

  // attach odds for each match
  for (let m of matches) {
    m.odds = await Odd.find({ matchId: m._id }).lean();
  }

  return matches;
}

export async function getMatchesBySport(sportId) {
  const matches = await Match.find({ sportId: sportId, kickoff: { $gt: new Date()} }).lean();
  
  for (let m of matches) {
    m.odds = await Odd.find({ matchId: m._id }).lean();
  }

  return matches;
}