import mongoose from "mongoose";
import { env } from "./env.js";

let mongoServer;

export const connectDB = async () => {
  try {
    await mongoose.connect(env.MONGODB_URI, {
      serverSelectionTimeoutMS: 2000,
      connectTimeoutMS: 2000,
    });
    console.log("MongoDB connected successfully");
  } catch (error) {
    if (env.NODE_ENV === "development") {
      console.warn(
        "Local MongoDB connection failed. Falling back to in-memory MongoDB server.",
        error.message,
      );
      const { MongoMemoryServer } = await import("mongodb-memory-server");
      mongoServer = await MongoMemoryServer.create({
        binary: {
          version: "5.0.15",
        },
      });
      const uri = mongoServer.getUri();
      await mongoose.connect(uri);
      console.log("Connected to in-memory MongoDB server");
    } else {
      console.error("MongoDB connection failed:", error.message);
      process.exit(1);
    }
  }
};

export const disconnectDB = async () => {
  try {
    await mongoose.connection.close();
    if (mongoServer) {
      await mongoServer.stop();
    }
    console.log("MongoDB disconnected");
  } catch (error) {
    console.error("Error disconnecting from MongoDB:", error.message);
  }
};
