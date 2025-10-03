import { useRef, useState } from "react";

export default function Meme() {
  const canvasRef = useRef(null);
  const [text, setText] = useState("");

  const drawMeme = () => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const img = new Image();
    img.src = "/robot.gif";
    img.onload = () => {
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "white";
      ctx.font = "30px Impact";
      ctx.textAlign = "center";
      ctx.fillText(text, canvas.width / 2, 40);
    };
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center space-y-4">
      <h2 className="text-3xl font-bold">🤖 Meme Generator</h2>
      <input
        type="text"
        className="px-4 py-2 rounded bg-gray-800 border border-gray-600"
        placeholder="Enter meme text"
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      <button
        onClick={drawMeme}
        className="px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded"
      >
        Generate Meme
      </button>
      <canvas ref={canvasRef} width={400} height={400} className="border mt-4" />
      <p className="text-sm text-gray-500">Right click → Save image</p>
    </div>
  );
}
