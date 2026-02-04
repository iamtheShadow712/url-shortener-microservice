import mongoose from "mongoose";

async function connectDB(databaseUrl) {
    if (typeof databaseUrl !== "string") {
        console.error("Enter valid database url");
        process.exit(1);
    }

    try {
        await mongoose.connect(databaseUrl);
        console.log("Database connected successfully");
    } catch (error) {
        console.error("Database connection failed");
        console.error(error);
        process.exit(1);
    }
}

export default connectDB;