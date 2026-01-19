import express from "express";
import http from "http";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db.ts";
import authRoutes from "./routes/auth.routes.ts";
import "./models/Messages.ts";
import { initializeSocket } from "./socket/socket.ts";
dotenv.config();
const app = express();
app.use(express.json());
app.use(cors());
app.use("/auth", authRoutes);

app.get("/", (req, res) => {
  res.send("server is running..");
});

const PORT = process.env.PORT || 3000

const server = http.createServer(app);
initializeSocket(server);
connectDB().then(() => {
  console.log("database connected...");
  server.listen(PORT, () => {
    console.log("server is running on port", PORT);
  })
}).catch((error) => {
  console.log("failed to start server due to database connection", error)
});

