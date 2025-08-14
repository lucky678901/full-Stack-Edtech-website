import mongoose from "mongoose";

export const connectDb = async () => {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/database');
    console.log("Database Connected");
  } catch (error) {
    console.log(error);
  }
};
