import mongoose from "mongoose";
import Sport from "./models/sport.js";
import Match from "./models/match.js";
import Odd from "./models/odd.js";
import Wallet from "./models/wallet.js";

import { sportsData } from "./data/sport.js";
import { matchesData } from "./data/match.js";
import { oddsData } from "./data/odd.js";
import { walletData } from "./data/wallet.js";

import dotenv from "dotenv";
dotenv.config({ path: "./config.env" });

const uri = process.env.ATLAS_URI;

async function seed() {
  try {
    await mongoose.connect(uri, { dbName: "betting" });
    console.log("Connected to MongoDB!");

    await Sport.deleteMany({});
    await Match.deleteMany({});
    await Odd.deleteMany({});
    await Wallet.deleteMany({});
    console.log("Collections cleared");

    await Sport.insertMany(sportsData);
    console.log("Inserted sports");

    await Match.insertMany(matchesData);
    console.log("Inserted matches");

    await Odd.insertMany(oddsData);
    console.log("Inserted odds");

    await Wallet.create(walletData);
    console.log("Inserted wallet");

    console.log("Seed finished successfully");
    process.exit(0);

  } catch (err) {
    console.error("Seed failed:", err);
    process.exit(1);
  }
}

seed();
