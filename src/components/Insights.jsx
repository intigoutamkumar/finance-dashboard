import { useApp } from "../context/AppContext";

const Insights = () => {
  const { transactions } = useApp();

  const expenses = transactions.filter(t => t.type === "expense");

  const totalExpense = expenses.reduce((a, t) => a + t.amount, 0);

  const categoryTotals = {};
  expenses.forEach(t => {
    categoryTotals[t.category] =
      (categoryTotals[t.category] || 0) + t.amount;
  });

  const topCategory = Object.keys(categoryTotals).length
    ? Object.keys(categoryTotals).reduce((a, b) =>
        categoryTotals[a] > categoryTotals[b] ? a : b
      )
    : "N/A";

  return (
    <div className="bg-white p-4 rounded-xl shadow-md">
      <h2 className="font-semibold mb-2">Insights</h2>
      <p>Total Expenses: ₹{totalExpense}</p>
      <p>Top Category: {topCategory}</p>
    </div>
  );
};

export default Insights;