import { useEffect, useState, useContext } from "react";
import axios from "axios";
import { AuthContext } from "../Components/AuthContext";
import { toast } from "react-toastify";

export default function TransactionHistory() {
  const { currentUser } = useContext(AuthContext);
  const [transactions, setTransactions] = useState([]);

  const fetchTransactions = async () => {
    try {
      const res = await axios.get("http://localhost:4000/api/transactions", {
        headers: { Authorization: `Bearer ${currentUser?.token}` },
      });
      setTransactions(res.data);
    } catch (err) {
      console.error(err);
      toast.error("Failed to fetch transactions");
    }
  };

  useEffect(() => {
    fetchTransactions();
  }, [currentUser]);

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this transaction?"))
      return;

    try {
      await axios.delete(`http://localhost:4000/api/transactions/${id}`, {
        headers: { Authorization: `Bearer ${currentUser?.token}` },
      });
      toast.success("Transaction deleted");
      fetchTransactions(); // Refresh list
    } catch (err) {
      console.error(err);
      toast.error("Failed to delete transaction");
    }
  };

  return (
    <div className="p-6 bg-gray-900 rounded-lg shadow-lg text-white max-w-5xl mx-auto">
      <h2 className="text-2xl font-bold mb-6">Transaction History</h2>

      {transactions.length === 0 ? (
        <p className="text-gray-400">No transactions yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border border-gray-700 rounded-lg overflow-hidden">
            <thead className="bg-gray-800 text-gray-300">
              <tr>
                <th className="p-3 text-left">Date</th>
                <th className="p-3 text-left">Type</th>
                <th className="p-3 text-left">Coin</th>
                <th className="p-3 text-left">Quantity</th>
                <th className="p-3 text-left">Price</th>
                <th className="p-3 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((tx, index) => (
                <tr
                  key={tx._id}
                  className={`hover:bg-gray-800 ${
                    index % 2 === 0 ? "bg-gray-900" : "bg-gray-950"
                  }`}
                >
                  <td className="p-3">{new Date(tx.date).toLocaleString()}</td>
                  <td
                    className={`p-3 font-semibold ${
                      tx.type === "buy" ? "text-green-400" : "text-red-400"
                    }`}
                  >
                    {tx.type}
                  </td>
                  <td className="p-3">{tx.coinId}</td>
                  <td className="p-3">{tx.amount}</td>
                  <td className="p-3">${tx.price.toFixed(2)}</td>
                  <td className="p-3 text-center">
                    <button
                      onClick={() => handleDelete(tx._id)}
                      className="bg-red-500 hover:bg-red-600 text-white px-3 py-1 rounded text-sm"
                    >
                      🗑 Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
