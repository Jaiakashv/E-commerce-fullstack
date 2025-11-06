import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
import productRoutes from "./routes/productRoutes.js";
import path from "path";
import { fileURLToPath } from "url";
dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

import connectDB from "./config/db.js";
connectDB();

app.use('/api/products', productRoutes);

const __dirname = path.resolve();

app.use(express.static(path.join(__dirname,"./front-end")));
app.get(/.*/, (req, res) => {
  res.sendFile(path.join(__dirname, "./front-end", "index.html"));
});



const PORT = process.env.PORT || 5000;
app.listen(PORT,()=> console.log(`Server running on port ${PORT}`)); 
