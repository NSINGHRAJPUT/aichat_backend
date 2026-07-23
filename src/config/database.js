import mongoose from "mongoose";

export default async function Database (){
    try {
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Mongoose connected to the database");
    } catch (error) {
        console.error("mongoose connection failed")
        console.error(error.message)
        process.exit(1)
    }
}