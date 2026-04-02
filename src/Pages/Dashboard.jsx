import SummaryCard from "../components/SummaryCard";
import TransactionTable from "../components/TransactionTable";
import RoleSwitcher from "../components/RoleSwitcher";
import Insights from "../components/Insights";
import Chart from "../components/Charts/LineChart";
import PieChartComp from "../components/Charts/PieChart";
import { useApp } from "../context/AppContext";

const Dashboard = () => {
  const { transactions } = useApp();

  const income = transactions
    .filter(t => t.type === "income")
    .reduce((a, t) => a + t.amount, 0);

  const expense = transactions
    .filter(t => t.type === "expense")
    .reduce((a, t) => a + t.amount, 0);

  const chartData = transactions.map(t => ({
    date: t.date,
    amount: t.amount
  }));

  return (
    <div className="space-y-6 p-4">

      {/* Header */}
      <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-md">
        <h1 className="text-xl font-bold">Finance Dashboard</h1>
        <RoleSwitcher />
      </div>

      {/* 💳 Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SummaryCard title="Income" value={income} />
        <SummaryCard title="Expenses" value={expense} />
        <SummaryCard title="Balance" value={income - expense} />
      </div>

      {/* Charts */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-white p-4 rounded-xl shadow-md">
          <h2 className="font-semibold mb-2">Balance Trend</h2>
          <Chart data={chartData} />
        </div>

        <div className="bg-white p-4 rounded-xl shadow-md">
          <h2 className="font-semibold mb-2">Spending Breakdown</h2>
          <PieChartComp data={transactions} />
        </div>
      </div>

      {/* Insights */}
      <Insights />

      {/* Transactions */}
      <div className="bg-white p-4 rounded-xl shadow-md">
        <h2 className="font-semibold mb-3">Transactions</h2>
        <TransactionTable />
      </div>

    </div>
  );
};

export default Dashboard;