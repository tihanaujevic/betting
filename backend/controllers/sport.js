import { getSportsService } from "../services/sport.js";

export async function getSportsController(req, res) {
    try {
        const sports = await getSportsService();
        res.status(200).json(sports);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}