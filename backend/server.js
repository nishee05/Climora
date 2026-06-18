import dotenv from "dotenv";
dotenv.config();

import express from "express";
import cors from "cors";
import weatherRoutes from "./routes/weatherRoutes.js";

const app = express();
app.use(cors());
app.use((req, res, next) => { console.log(`[Request] ${req.method} ${req.originalUrl}`); next(); });
app.use("/api", weatherRoutes);

app.get("/", (req, res) => {
  res.send("API running 🚀");
});



const PORT = process.env.PORT || 8000;

app.listen(PORT,'0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});