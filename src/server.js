// const express = require("express")
import express from "express";
import dotenv from "dotenv";
import rateLimiter from "./middleware/reateLimiter.js";
import transactionsRoute from "./routes/transactionsRoute.js";
dotenv.config();
import { initDB } from "./config/db.js";


const app = express();

// middleware
app.use(rateLimiter)
app.use(express.json());



app.use("/api/transactions", transactionsRoute)

const PORT = process.env.PORT || 5001;

app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "ok" })
})

initDB().then(() => {
  app.listen(PORT, () => {
    console.log("Server is up and running on PORT:", PORT);
  });
})


