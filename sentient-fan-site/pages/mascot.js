export default function Mascot() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center space-y-6">
      <h2 className="text-3xl font-bold">🤖 Meet the Sentient Mascot</h2>
      <img src="/robot.gif" alt="Pixel Robot" className="w-48 h-48 animate-bounce" />
      <p className="text-gray-400">Our pixel-art robot represents the Sentient spirit ✨</p>
    </div>
  );
}
