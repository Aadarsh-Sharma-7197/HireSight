const DIMENSIONS = [
  { key: "technical", label: "Technical Depth", description: "How well did students demonstrate domain knowledge?" },
  { key: "communication", label: "Communication", description: "Were students able to articulate their thoughts clearly?" },
  { key: "problemSolving", label: "Problem Solving", description: "Did they approach problems with a structured mindset?" },
  { key: "attitude", label: "Attitude & Motivation", description: "Did students show enthusiasm and professional demeanor?" },
];

export default function RatingDimensions({ ratings, onChange }) {
  return (
    <div className="space-y-6">
      <p className="text-xs font-semibold text-text-lighter uppercase tracking-wide">Rate on a scale of 1 to 5</p>
      {DIMENSIONS.map(({ key, label, description }) => (
        <div key={key} className="bg-surface border border-border rounded-xl p-5 shadow-sm">
          <div className="flex items-start justify-between gap-4 mb-4">
            <div>
              <p className="font-medium text-text text-sm">{label}</p>
              <p className="text-xs text-text-lighter mt-0.5">{description}</p>
            </div>
            <span className="text-2xl font-bold font-display text-accent tabular-nums w-8 text-right shrink-0">
              {ratings[key] || "—"}
            </span>
          </div>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => onChange(key, val)}
                className={`flex-1 py-2.5 rounded-lg text-sm font-semibold border transition-all duration-150 cursor-pointer ${
                  ratings[key] === val
                    ? "bg-accent text-white border-accent shadow-sm"
                    : "bg-surface border-border text-text-lighter hover:border-accent/40 hover:text-text hover:bg-accent-lighter"
                }`}
              >
                {val}
              </button>
            ))}
          </div>
          <div className="flex justify-between mt-1.5">
            <span className="text-xs text-text-lighter">Poor</span>
            <span className="text-xs text-text-lighter">Excellent</span>
          </div>
        </div>
      ))}
    </div>
  );
}
