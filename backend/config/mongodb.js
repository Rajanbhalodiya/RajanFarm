import mongoose from "mongoose"

const connectDB = async () => {
    mongoose.connection.on('connected', () => console.log("Database Connected"))

    try {
        await mongoose.connect(`${process.env.MONGODB_URI}/rajanfarm`)
    } catch (error) {
        console.log("Cloud MongoDB Connection Failed. Trying Local Fallback...", error.message)
        await mongoose.connect(`mongodb://127.0.0.1:27017/rajanfarm`)
    }
}

export default connectDB