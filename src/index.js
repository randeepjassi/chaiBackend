import mongoose from "mongoose";
import {DB_NAME} from "./constant.js";
import connectDB from "./db/index.js";
import dotenv from "dotenv";

dotenv.config();

connectDB()
.then(() => {
    app.listen(process.env.PORT || 8000, () => {
        console.log(`Server is running on port ${process.env.PORT || 8000}`);
    })
    app.on("error", (err) => {
        console.error("Express server error", err);
        throw err;
    })
    console.log("Database connected successfully");
})
.catch((error) => {
    console.error("Database connection failed !!!", error);
    process.exit(1); // Exit the process with a failure code
});


/* 

import express from "express";

const app = express();

(async ()=>{
    try {
        await mongoose.connect(`${process.env.MONGODB_URL}/${DB_NAME}`);
        console.log("Database connected successfully");
        app.on("error", (err) => {
            console.error("Express server error", err);
            throw err;
        })
        app.listen(process.env.PORT, () => {
            console.log(`Server is running on port ${process.env.PORT}`);
        }

    } 
    
    catch (error) {
        console.error("Database connection failed", error);
        throw error;  
    }
})();

*/