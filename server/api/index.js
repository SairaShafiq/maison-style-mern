import mongoose from "mongoose";
import app from "../app.js";

let connecting;

function connectDB() {
  if (!connecting) {
    connecting = mongoose.connect(process.env.MONGO_URI);
  }
  return connecting;
}

export default async function handler(req, res) {
  try {
    await connectDB();
  } catch (err) {
    connecting = null;
    return res.status(500).json({ error: "Database connection failed" });
  }
  return app(req, res);
}