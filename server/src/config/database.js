import mongoose from "mongoose";

const connectDatabase = async () => {
  const mongoUri = process.env.MONGO_URI || process.env.MONGO_URL;
  if (!mongoUri) {
    throw new Error("Set MONGO_URI (or MONGO_URL) in the project root .env file.");
  }

  await mongoose.connect(mongoUri);
  console.log("MongoDB connected.");
};

export default connectDatabase;
