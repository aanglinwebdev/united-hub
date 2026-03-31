export default function Polls() {
  return (
    <div className="max-w-xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Fan Poll</h2>

      <div className="bg-white p-6 rounded-2xl shadow">
        <p className="mb-4 font-semibold">Who should start this weekend?</p>

        <div className="flex flex-col gap-3">
          {["Player A", "Player B", "Player C"].map((option) => (
            <button
              key={option}
              className="bg-gray-200 hover:bg-red-600 hover:text-white p-2 rounded-xl transition"
            >
              {option}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}