import mongoose from "mongoose";
import {DB_NAME} from "../constant.js";



const connectDB = async () => {
    try {
        const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URL}/${DB_NAME}`);
        console.log(`\nDatabase connected successfully at ${connectionInstance.connection.host}`);
    } catch (error) {
        console.error("Database connection failed", error);
        process.exit(1); // Exit the process with a failure code 
    }
};

export default connectDB;