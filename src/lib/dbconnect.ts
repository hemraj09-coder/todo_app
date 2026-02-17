import mongoose from "mongoose";

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL!);
        const connection = mongoose.connection;

        connection.on("error", (err) => {
            console.error("MongoDB connection error:", err);
        });

        connection.on("connected", (err) => {
            console.log("MongoDB connected successfully");
        });
        
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
        process.exit(1); // Exit the process with an error code
    }
};

export default connectDB;
