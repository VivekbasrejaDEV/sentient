export default function Timeline() {
  const steps = [
    "Teach the Robot Brain 🧠",
    "Earn Tokens 💎",
    "Keep Data Safe 🔒",
    "Community Governs 🌍",
  ];

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6">
      <h2 className="text-3xl font-bold mb-8">⚡ How Sentient Works</h2>
      <div className="space-y-6 max-w-lg">
        {steps.map((step, i) => (
          <div
            key={i}
            className="p-4 rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 animate-fadeIn"
            style={{ animationDelay: `${i * 0.5}s`, animationFillMode: "forwards" }}
          >
            {step}
          </div>
        ))}
      </div>
      <style jsx>{`
        .animate-fadeIn {
          opacity: 0;
          transform: translateY(20px);
          animation: fadeIn 1s ease forwards;
        }
        @keyframes fadeIn {
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
}
