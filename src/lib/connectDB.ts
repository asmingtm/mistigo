import mongoose from "mongoose";
import c from "chalk";
import { MONGODB_URI } from "@consts";

interface ConnectionObject{
    isConnected?: number;
}

const connection: ConnectionObject = {}
export async function connectDB(): Promise<void> {
    if(connection.isConnected){
        console.log("Database is already connected!");
        return;
    }
    try{
        const db = await mongoose.connect(MONGODB_URI);
        connection.isConnected = db.connections[0].readyState;

        console.log(c.green("Database connected sucessfully!"));
    }
    catch(err){
        console.error("Database connection failed:", err);

        process.exit(1);
    }
}