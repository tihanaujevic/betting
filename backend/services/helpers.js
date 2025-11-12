import Bet from "../db/models/bet.js"
import Wallet from "../db/models/wallet.js";

export async function settleRelatedBets(match) {
    const matchId = match._id
    const bets = await Bet.find()
        .populate({
            path: "selections",
            populate: { path: "matchId", select: "result status" }
        });

    const relatedBets = bets.filter(bet =>
        bet.selections.some(s => s.matchId._id.toString() === matchId.toString())
    );

    for (const bet of relatedBets) {
        const allFinished = bet.selections.every(s => s.matchId.status === "finished");
        if (!allFinished) continue;

        const allCorrect = bet.selections.every(s => s.matchId.result === s.type);

        if (allCorrect) {
            await Wallet.findByIdAndUpdate(
                bet.walletId,
                {
                    $inc: { balance: bet.possibleWin },
                    $push: {
                        history: {
                            type: "win",
                            amount: bet.possibleWin,
                            details: "Bet won",
                            betId: bet._id,
                            date: new Date()
                        }
                    }
                }
            );
            await Bet.findByIdAndUpdate(bet._id, { status: "won" });
        }
    }
}
