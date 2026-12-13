import pool from "./config.js";

async function testConnection() {
    try {
        const result = await pool.query("SELECT NOW()");
        console.log("Database connection successful to PostgreSQL:");
        console.log("Current time:", result.rows[0].now);
    } catch (error) {
        console.error("Error connecting to the database:", error.message);
    } finally {
        await pool.end();
    }
}

testConnection();