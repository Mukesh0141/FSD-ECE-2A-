import mongoose from "mongoose";

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL)
        console.log("Database successfully connected.")
    } catch (error) {
        console.log("Database not connected.", error.message)
    }
}

export default connectDB

// ems
// npm init
// npm install express mongoose
// npm install --save-dev nodemon