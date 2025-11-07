import Sport from "../db/models/sport.js";

export async function getSportsService() {
    return await Sport.find({});
}