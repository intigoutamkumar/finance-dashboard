import { useState } from "react";
import { useApp } from "../context/AppContext";

const TransactionTable = () => {
  const { transactions, filter, setFilter, role, setTransactions } = useApp();
  const [sortType, setSortType] = useState("");

  const filtered = transactions.filter(t =>
    t.category.toLowerCase().includes(filter.toLowerCase())
  );

  let sorted = [...filtered];

  if (sortType === "low") sorted.sort((a, b) => a.amount - b.amount);
  if (sortType === "high") sorted.sort((a, b) => b.amount - a.amount);

  return (
    <div>

      {/* 🔍 Controls */}
      <div className="flex gap-2 mb-3">
        <input
          placeholder="Search category..."
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
          className="border p-2 w-full rounded"
        />

        <select
          onChange={(e) => setSortType(e.target.value)}
          className="border p-2 rounded"
        >
          <option value="">Sort</option>
          <option value="low">Low → High</option>
          <option value="high">High → Low</option>
        </select>
      </div>

      {/* ➕ Admin Feature */}
      {role === "admin" && (
        <button
          onClick={() => {
            const newTx = {
              id: Date.now(),
              date: "2026-04-05",
              amount: 1000,
              category: "Misc",
              type: "expense"
            };
            setTransactions(prev => [...prev, newTx]);
          }}
          className="bg-indigo-500 text-white px-4 py-2 mb-3 rounded hover:bg-indigo-600"
        >
          + Add Transaction
        </button>
      )}

      {/* 📋 Table */}
      <table className="w-full border rounded overflow-hidden">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2">Date</th>
            <th className="p-2">Amount</th>
            <th className="p-2">Category</th>
            <th className="p-2">Type</th>
          </tr>
        </thead>

        <tbody>
          {sorted.map(t => (
            <tr key={t.id} className="text-center border-t">
              <td className="p-2">{t.date}</td>
              <td className="p-2">₹{t.amount}</td>
              <td className="p-2">{t.category}</td>
              <td className="p-2">{t.type}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TransactionTable;