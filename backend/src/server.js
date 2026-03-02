import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import connectDB from "./config/db.js";

import memberRoutes from "./routes/memberRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";

dotenv.config();
connectDB();

const app = express();

app.use(
  cors({
    // origin: "http://localhost:5173",
  })
);
app.use(express.json());

app.use("/members", memberRoutes);
app.use("/payments", paymentRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("http://localhost:" + PORT);
});
