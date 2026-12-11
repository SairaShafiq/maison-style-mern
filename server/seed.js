import mongoose from "mongoose";
import dotenv from "dotenv";
import Project from "./models/Project.js";

dotenv.config();

const projects = [
  {
    image: "/imgs/livingroom2.jpg",
    alt: "Modern Living Room",
    title: "Modern Living Room",
     category: "Living Room",
    text: "A warm and elegant living space designed for modern family living.",
  },
  {
    image: "/imgs/livinroomm3.jpg",
    alt: "Luxury Living Room",
    title: "Luxury Interior",
     category: "Living Room",
    text: "A sophisticated interior combining natural materials and modern design.",
  },
  {
    image: "/imgs/livingroompic.jpg",
    alt: "Elegant Living Room",
    title: "Elegant Living Space",
     category: "Living Room",
    text: "A comfortable and timeless space created with refined interior style.",
  },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    await Project.deleteMany();
    await Project.insertMany(projects);
    console.log("Projects added to database");
  } catch (err) {
    console.log("Seed error:", err.message);
  } finally {
    await mongoose.disconnect();
  }
}

seed();