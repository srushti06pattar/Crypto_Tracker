import Transaction from "../models/Transactionmodel.js";

// ✅ GET /api/transactions - Get user's trade history
export const getTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find({ userId: req.user.id })
      .sort({ date: -1 }); // latest first
    res.json(transactions);
  } catch (err) {
    console.error("Error in getTransactions:", err.message);
    res.status(500).json({ error: "Failed to fetch transactions" });
  }
};

export const deleteTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.findOne({
      _id: req.params.id,
      userId: req.user.id, // only delete if it belongs to logged-in user
    });

    if (!transaction) {
      return res.status(404).json({ error: "Transaction not found" });
    }

    await transaction.deleteOne();
    res.json({ message: "Transaction deleted successfully" });
  } catch (err) {
    console.error("Error in deleteTransaction:", err.message);
    res.status(500).json({ error: "Failed to delete transaction" });
  }
};
