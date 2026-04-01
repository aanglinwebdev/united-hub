import teamForm from "../data/teamForm";

export default function TeamForm() {
  return (
    <div className="bg-white rounded-2xl shadow p-4">
      <h2 className="text-lg font-bold mb-4">Team Form (Last 5 Games)</h2>
      <div className="space-y-2">
        {teamForm.map((t, idx) => (
          <div key={idx} className="flex justify-between items-center text-sm">
            <span>{t.team}</span>
            <div className="flex gap-1">
              {t.form.map((f, i) => (
                <span
                  key={i}
                  className={`w-6 h-6 flex items-center justify-center rounded-full text-white font-bold ${
                    f === "W"
                      ? "bg-green-500"
                      : f === "D"
                      ? "bg-yellow-400"
                      : "bg-red-500"
                  }`}
                >
                  {f}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}