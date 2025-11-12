import Wallet from "../db/models/wallet.js";
import Odd from "../db/models/odd.js";
import Bet from "../db/models/bet.js";

export async function placeBetService({ stake, selections }) {
    if (!selections || selections.length === 0)
        throw new Error("No selections provided");

    if (!stake || stake <= 0)
        throw new Error("Stake must be positive");

    const wallet = await Wallet.findOne();
    if (!wallet) throw new Error("Wallet not found");

    // fetch all odds with match populated
    const odds = await Odd.find({ _id: { $in: selections } }).populate("matchId");
    if (odds.length !== selections.length) throw new Error("Some odds not found");

    // check odd value
    const disabledOdds = odds.filter(o => !o.value || o.value <= 1);
    if (disabledOdds.length > 0)
        throw new Error("Cannot bet on disabled odds");

    // check match time
    const pastMatches = odds.filter(o => new Date(o.matchId.kickoff) <= new Date());
    if (pastMatches.length > 0)
        throw new Error("Cannot bet on matches that have already started or finished");

    // check for duplicate matches
    const matchIds = odds.map(o => o.matchId._id.toString());
    if (new Set(matchIds).size !== matchIds.length)
        throw new Error("Cannot bet same match twice");

    // check topOffer rules
    const topMatches = odds.filter(o => o.matchId.topOffer);
    if (topMatches.length > 1)
        throw new Error("Cannot combine multiple top offer matches");

    if (topMatches.length === 1) {
        const nonTopOdds = odds.filter(o => o.value >= 1.1);

        if (nonTopOdds.length < 5)
            throw new Error("Top offer bet must contain at least 5 additional matches with odds ≥ 1.1");
    }

    // calculate total odds
    const totalOdds = odds.reduce((acc, o) => acc * o.value, 1);

    // fee 5%
    const fee = stake * 0.05;
    const netStake = stake - fee;

    // deduct full stake from wallet
    if (wallet.balance < stake) throw new Error("Insufficient balance");
    wallet.balance -= stake;

    // payout calculation
    const possibleWin = totalOdds * netStake;

    // save bet
    const bet = await Bet.create({
        stake,
        totalOdds,
        possibleWin: possibleWin,
        topOffer: topMatches.length === 1,
        selections,
        walletId: wallet._id
    });

    // history stores netStake as amount "used for bet"
    wallet.history.push({
        type: "bet",
        amount: stake,
        details: `Net stake ${netStake} on ${odds.length} matches`,
        betId: bet._id
    });
    await wallet.save();

    return bet;
}
