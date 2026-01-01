import { sql } from "../config/db.js";

export const getGransactionsByUserId = async (req, res) => {
    try {
        const { userId } = req.params;
        const transactions = await sql`SELECT * FROM transactions WHERE user_id = ${userId} ORDER BY created_at DESC`
        res.status(200).json({ transactions })
    } catch (error) {
        console.log("Error fetching transactions", error)
        res.status(500).json({ message: "Internal server error" })
    }
}

export const createTransaction = async (req, res) => {
    try {
        const { title, amount, category, user_id } = req.body;
        if (!title || amount === undefined || !category || !user_id) {
            return res.status(400).json({ message: "All fields are required" })
        }

        const transaction = await sql`INSERT INTO transactions (user_id, title, amount, category) VALUES (${user_id}, ${title}, ${amount}, ${category}) RETURNING *`

        res.status(201).json({ message: "Transaction created successfully", transaction })
    } catch (error) {
        console.log("Error creating transaction", error)
        res.status(500).json({ message: "Internal server error" })
    }
}

export const deleteTransaction = async (req, res) => {
    try {
        const { id } = req.params;

        if (isNaN(parseInt(id))) {
            return res.status(400).json({ message: "Invalid transaction ID" })
        }
        const transaction = await sql`DELETE FROM transactions WHERE id = ${id} RETURNING *`
        if (transaction.length === 0) {
            return res.status(404).json({ message: "Transaction not found" })
        } else {
            return res.status(200).json({ message: "Transaction deleted successfully", transaction })
        }
    } catch (error) {
        console.log("Error deleting transaction", error)
        res.status(500).json({ message: "Internal server error" })
    }
}

export const getSummaryByUserId = async (req, res) => {
    try {
        const { userId } = req.params;
        const balanceResult = await sql`
      SELECT COALESCE(SUM(amount), 0) AS balance
      FROM transactions
      WHERE user_id = ${userId}
    `
        const balance = balanceResult[0].balance;
        const incomeResult = await sql`
      SELECT COALESCE(SUM(amount), 0) AS income
      FROM transactions
      WHERE user_id = ${userId} AND amount > 0
    `
        const income = incomeResult[0].income;
        const expenseResult = await sql`
      SELECT COALESCE(SUM(amount), 0) AS expense
      FROM transactions
      WHERE user_id = ${userId} AND amount < 0
    `
        const expense = expenseResult[0].expense;
        const summary = {
            balance,
            income,
            expense,
            createdAt: new Date().toISOString()
        }
        res.status(200).json({ summary })
    } catch (error) {
        console.log("Error fetching transactions", error)
        res.status(500).json({ message: "Internal server error" })
    }
}