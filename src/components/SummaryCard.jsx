const SummaryCard = ({ title, value }) => {
  return (
    <div className="bg-gradient-to-r from-indigo-500 to-purple-500 text-white p-6 rounded-xl shadow-lg">
      <p className="text-sm opacity-80">{title}</p>
      <h2 className="text-2xl font-bold mt-2">₹{value}</h2>
    </div>
  );
};

export default SummaryCard;