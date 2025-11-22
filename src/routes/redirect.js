import express from "express";
import { pool } from "../db.js";

const router = express.Router();

router.get("/:code", async (req, res) => {
    const { code } = req.params;

    try {
        const result = await pool.query("SELECT * FROM links WHERE code=$1", [code]);

        if (result.rows.length > 0) {
            const url = result.rows[0].url;
            // Ensure URL has protocol
            const destination = url.startsWith("http") ? url : `http://${url}`;
            return res.redirect(destination);
        } else {
            return res.status(404).send("Link not found");
        }
    } catch (error) {
        console.error("Error redirecting:", error);
        res.status(500).send("Internal Server Error");
    }
});

export default router;
