// server/routes/transactionRoutes.js
import express from "express";
import { getTransactions,deleteTransaction} from "../controllers/transactionController.js";

import { verifyToken } from "../middleware/auth.js";

const router = express.Router();

// Fetch all transactions for logged-in user
router.get("/", verifyToken, getTransactions);
router.delete("/:id", verifyToken, deleteTransaction); 

export default router;
