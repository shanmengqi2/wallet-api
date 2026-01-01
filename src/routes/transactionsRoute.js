import express from "express";
import { getGransactionsByUserId, createTransaction, deleteTransaction, getSummaryByUserId } from "../controllers/transactionsController.js";
const router = express.Router();

router.post("/", createTransaction)

router.get("/:userId", getGransactionsByUserId)

router.delete("/:id", deleteTransaction)

router.get("/summary/:userId", getSummaryByUserId)

export default router