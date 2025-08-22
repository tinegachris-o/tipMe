// app.js
import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();
const port = process.env.PORT;
import connectionDB from "./utilis/connectionDB.js";
const app = express();

import tipRoutes from "./routes/tip.route.js";
import stkPushRoutes from "./routes/stkRoutes.js";
import workerRoutes from "./routes/worker.routes.js";
app.use(
  cors({
    origin: "http://localhost:5173", // or your client URL
    credentials: true,
  })
);

app.use(express.json());
app.use(cookieParser());
app.use("/api/tip", tipRoutes);
app.use("/api/mpesa", stkPushRoutes);
app.use("/api/auth", workerRoutes);

///database

connectionDB();
app.listen(port, () => {
  console.log(`server listening to port ${port}`);
});
