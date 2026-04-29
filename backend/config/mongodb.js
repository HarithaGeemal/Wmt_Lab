import mongoose from "mongoose";

const connectDB = async () => {
    try {
        mongoose.connection.on("connected" , () => {
            console.log("Connected to MongoDB")
        })

        await mongoose.connect(`${process.env.MONGO_URI}/wmt`)
    } catch (error) {
        console.error("Failed to connect to MongoDB", error);
        process.exit(1);
    }
}

export default connectDB