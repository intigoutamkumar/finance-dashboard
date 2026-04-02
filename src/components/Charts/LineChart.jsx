import { LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";

const Chart = ({ data }) => {
  return (
    <LineChart width={400} height={200} data={data}>
      <XAxis dataKey="date" />
      <YAxis />
      <Tooltip />
      <Line type="monotone" dataKey="amount" />
    </LineChart>
  );
};

export default Chart;