import mongoose from "mongoose";

const connectDB = async () => {
  try {
    mongoose.connection.on("connected", () => {
      console.log("MongoDB connected");
    });

    await mongoose.connect(process.env.MONGODB_URI as string);
  } catch (err) {
    console.error("Failed to connect to MongoDB: ", err);
    throw err;
  }
};

export default connectDB;
