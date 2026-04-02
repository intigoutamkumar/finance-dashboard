import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

/* 🎨 Modern color palette */
const COLORS = [
  "#6366F1", // Indigo
  "#22C55E", // Green
  "#F59E0B", // Amber
  "#EF4444", // Red
  "#3B82F6", // Blue
  "#A855F7", // Purple
];

const PieChartComp = ({ data }) => {
  return (
    <div className="flex justify-center">
      <PieChart width={350} height={250}>
        <Pie
          data={data}
          dataKey="amount"
          nameKey="category"
          cx="50%"
          cy="50%"
          outerRadius={80}
          label
        >
          {data.map((entry, index) => (
            <Cell key={index} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>

        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
};

export default PieChartComp;