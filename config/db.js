import mongoose from "mongoose";

let connected = false;

const connectDB = async () => {
  if (connected) {
    console.log("MongoDB already connected");
    return;
  }

  if (!process.env.MONGODB_URI) {
    throw new Error("Please define the MONGODB_URI environment variable.");
  }

  try {
    const db = await mongoose.connect(process.env.MONGODB_URI);

    console.log("Database:", db.connection.name);
    console.log("Host:", db.connection.host);

    connected = db.connections[0].readyState === 1;

    console.log("MongoDB Connected Successfully!");
  } catch (error) {
    console.error("MongoDB Connection Error:", error);
    throw error;
  }
};

export default connectDB;
