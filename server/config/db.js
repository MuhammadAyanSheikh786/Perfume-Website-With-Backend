// config/db.js
import mongoose from "mongoose";
import colors from "colors";

const connectDB = async () => {
  try {
    // MongoDB connection options
    const options = {
      maxPoolSize: 10,
      serverSelectionTimeoutMS: 5000,
      socketTimeoutMS: 45000,
    };

    const conn = await mongoose.connect(process.env.MONGODB_URI, options);

    console.log(`\n  MongoDB Connected: ${conn.connection.host}`.green.bold);

    // Connection event listeners
    mongoose.connection.on("error", (err) => {
      console.log(`MongoDB connection error: ${err}`.red);
    });

    mongoose.connection.on("disconnected", () => {
      console.log("MongoDB disconnected".yellow);
    });

    mongoose.connection.on("reconnected", () => {
      console.log("MongoDB reconnected".green);
    });

    // Graceful shutdown
    process.on("SIGINT", async () => {
      await mongoose.connection.close();
      console.log("MongoDB connection closed due to app termination".yellow);
      process.exit(0);
    });
  } catch (error) {
    console.error(`Error: ${error.message}`.red.bold);
    process.exit(1);
  }
};

export default connectDB;
