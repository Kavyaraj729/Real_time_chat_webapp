import express from "express";
import cookieParser from "cookie-parser"
import authRoutes from "./routes/auth.route.js";
import messageRoute from "./routes/message.route.js"
import dotenv from "dotenv";
import { connectDB } from "./lib/db.js";
import {app,server} from "./lib/socket.js"
import cors from "cors";
dotenv.config();
 
const PORT = process.env.PORT;
app.use(express.json({ limit: '10mb' }));
app.use(cookieParser());
app.use(cors({ 
    origin:"http://localhost:5173",
    credentials:true
}));
app.use("/api/auth", authRoutes);
app.use("/api/messages", messageRoute);

server.listen (PORT, ()=>{
    console.log("Server is running on PORT:"+ PORT);
    connectDB();
}) 