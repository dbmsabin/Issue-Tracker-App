import mongoose from "mongoose";
async function connectDB() {
    try {
        const conn = await mongoose.connect("mongodb://localhost:27017/issue_tracker");
        console.log(`Connected to MongoDB at: ${conn.connection.host}`);
    } catch (err) {
        console.error("Error connecting to MongoDB:", err.message);
        process.exit(1);
    }
}
export default connectDB;