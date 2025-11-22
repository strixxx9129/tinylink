import fs from "fs";
import { pool } from "./src/db.js";
import path from "path";

const schemaPath = path.join(process.cwd(), "schema.sql");
const schema = fs.readFileSync(schemaPath, "utf8");

async function setup() {
    try {
        console.log("Running schema...");
        await pool.query(schema);
        console.log("Database setup complete!");
        process.exit(0);
    } catch (err) {
        console.error("Error setting up database:", err);
        process.exit(1);
    }
}

setup();
