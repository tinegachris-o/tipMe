import mongoose from "mongoose";
import dotenv from "dotenv";
import Worker from "./models/worker.model.js";
import bcrypt from "bcryptjs";

dotenv.config();

const images = [
  "/man.jpg",
  "/man1.jpg",
  "/man2.jpg",
  "/man4.jpg",
  "/man5.jpg",
  "/man6.jpg",
  "/man7.jpg",
];

const seedWorkers = [
  {
    firstName: "Jame",
    lastName: "Mwangi",
    phone: "254712345678",
    idNumber: "12345678",
    profilePic: images[0],
    role: "worker",
  },
  {
    firstName: "Winnie",
    lastName: "Hassan",
    phone: "254701234567",
    idNumber: "23456789",
    profilePic: images[1],
    role: "worker",
  },
  {
    firstName: "tinega",
    lastName: "chris",
    phone: "254111222052",
    idNumber: "40130901",
    profilePic: images[1],
    role: "admin",
    email: "tinegachris797@gmail.com", // ✅ your custom admin email
    password: "tinega#7578", 
    mustChangePassword:false,// ✅ plaintext for now, will hash next
  },
  {
    firstName: "Ali",
    lastName: "Hassan",
    phone: "254703987654",
    idNumber: "34567890",
    profilePic: images[2],
    role: "worker",
  },
  {
    firstName: "Mary",
    lastName: "Atieno",
    phone: "254711223344",
    idNumber: "45678901",
    profilePic: images[3],
    role: "worker",
  },
  {
    firstName: "Peter",
    lastName: "Kamau",
    phone: "254799112233",
    idNumber: "56789012",
    profilePic: images[4],
    role: "worker",
  },
];

async function seedDB() {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("MongoDB connected");

    // Hash passwords
    for (let worker of seedWorkers) {
      // If email not provided, auto-generate
      if (!worker.email) {
        worker.email = worker.firstName.toLowerCase() + "@gmail.com";
      }

      // Hash password
      if (!worker.password) {
        worker.password = await bcrypt.hash(worker.firstName, 10);
      } else {
        worker.password = await bcrypt.hash(worker.password, 10);
      }
    }

    await Worker.deleteMany();
    await Worker.insertMany(seedWorkers);

    console.log("✅ Seed data inserted", seedWorkers);
    process.exit();
  } catch (error) {
    console.error("Error seeding data:", error);
    process.exit(1);
  }
}

seedDB();
