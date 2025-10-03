import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center space-y-6 text-center">
      <h1 className="text-5xl font-extrabold bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 bg-clip-text text-transparent">
        Sentient Fan Hub
      </h1>
      <p className="text-lg text-gray-400">Explore cool Sentient mini-projects 🚀</p>
      <nav className="flex flex-wrap justify-center gap-4">
        <Link href="/meme" className="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-700">Meme Generator</Link>
        <Link href="/timeline" className="px-4 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-700">Timeline</Link>
        <Link href="/mascot" className="px-4 py-2 rounded-lg bg-pink-600 hover:bg-pink-700">Mascot</Link>
        <Link href="/starter-pack" className="px-4 py-2 rounded-lg bg-green-600 hover:bg-green-700">Starter Pack</Link>
      </nav>
      <p className="text-sm text-gray-500">💡 Press <strong>S</strong> to unlock a secret…</p>
      <script dangerouslySetInnerHTML={{
        __html: `
          document.addEventListener("keydown", (e) => {
            if (e.key.toLowerCase() === "s") {
              alert("🔑 You unlocked the Sentient Secret Role!");
            }
          });
        `
      }} />
    </div>
  );
}
