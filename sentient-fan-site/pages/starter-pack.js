export default function StarterPack() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center space-y-6 p-6">
      <h2 className="text-3xl font-bold">📦 Sentient Starter Pack</h2>
      <ul className="space-y-4">
        <li><a href="https://sentient.org" target="_blank" className="text-purple-400 hover:underline">🌐 Official Website</a></li>
        <li><a href="https://twitter.com" target="_blank" className="text-purple-400 hover:underline">🐦 Twitter</a></li>
        <li><a href="https://discord.gg" target="_blank" className="text-purple-400 hover:underline">💬 Discord</a></li>
        <li><a href="https://youtube.com" target="_blank" className="text-purple-400 hover:underline">🎥 Explainer Video</a></li>
      </ul>
    </div>
  );
}
