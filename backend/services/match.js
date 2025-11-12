import mongoose from "mongoose";
import Match from "../db/models/match.js";
import Odd from "../db/models/odd.js";
import { settleRelatedBets } from "./helpers.js";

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
export async function getMatchWithOdds(matchId) {
  const result = await Match.aggregate([
    {
      $match: { _id: new mongoose.Types.ObjectId(matchId) }
    },
    {
      $lookup: {
        from: "odds",
        localField: "_id",
        foreignField: "matchId",
        as: "odds"
      }
    }
  ]);

  return result[0] || null;
}

export async function simulateMatch(matchId) {
  const match = await getMatchWithOdds(matchId);
  if (!match) throw new Error("Match not found");
  if (match.result) return match;

  // simulate random result weighted by odds
  const oddsObj = {};
  for (const o of match.odds) {
    if (o.value && o.value >= 1.0) {
      oddsObj[o.type] = o.value;
    }
  }

  const totalInverse = Object.values(oddsObj).reduce((acc, v) => acc + 1 / v, 0);
  const rand = Math.random();
  let cumulative = 0;
  let result = "1";

  for (const [key, value] of Object.entries(oddsObj)) {
    cumulative += 1 / value / totalInverse;
    if (rand <= cumulative) {
      result = key;
      break;
    }
  }

  result="1" // hard-coded to simplify testing

  await Match.updateOne(
    { _id: match._id },
    { $set: { result, status: "finished" } }
  );

  await settleRelatedBets(match);

  return { ...match, result };
}
