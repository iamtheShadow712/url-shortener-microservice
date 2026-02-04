import app from "./app.js";
import connectDB from "./config/db.config.js";
import CONFIG from "./config/env.config.js";

function main() {
    const PORT = CONFIG.PORT;
    connectDB(`${CONFIG.DATABASE_URL}`)
        .then(() => {
            app.listen(PORT, () => {
                console.log(`Server is running on port: ${PORT}`)
            })
        })
        .catch((err) => {
            console.error("Database connection Failed");
            process.exit(1);
        })
}

main()