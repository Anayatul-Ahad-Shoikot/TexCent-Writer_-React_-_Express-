// src/App.jsx
import { useState } from "react";
import axios from "axios";

const ACCENTS = [
  "Select accent",
  "Shinchan",
  "Scooby-Doo",
  "Yoda",
  "Pirates",
  "Shakespeare",
  "Surfer",
  "Cowboy",
  "Robot",
  "Gangster",
  "Valley Girl",
  "British Gentleman",
  "New Yorker",
  "Southern Belle",
  "Hacker",
  "Alien"
];

export default function App() {
  const [accent, setAccent] = useState();
  const [text, setText] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleConvert = async () => {
    setLoading(true);
    try {
      const { data } = await axios.post(`https://texcent-writer.onrender.com/accentwriter`, { accent, mainText: text });
      setResult(data.generatedText || data.error);
    } catch (e) {
      setResult(e.response?.data?.error || "Network error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 to-sky-100 p-4">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-8 space-y-6">
        <h1 className="text-3xl font-bold text-center text-sky-700">
          TexCent Writer
        </h1>

        <div>
          <label className="block text-sm font-semibold mb-2 text-slate-700">
            Choose Accent
          </label>
          <select
            value={accent}
            onChange={(e) => setAccent(e.target.value)}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-sky-500"
          >
            {ACCENTS.map((a) => (
              <option key={a} value={a}>
                {a}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-2 text-slate-700">
            Original Text
          </label>
          <textarea
            rows={4}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type something..."
            className="w-full border border-slate-300 rounded-lg px-3 py-2 resize-none focus:outline-none focus:ring-2 focus:ring-sky-500"
          />
        </div>

        <button
          onClick={handleConvert}
          disabled={loading || !text}
          className="w-full bg-sky-600 text-white font-semibold py-2.5 rounded-lg hover:bg-sky-700 disabled:opacity-50 transition"
        >
          {loading ? "Converting…" : "Convert"}
        </button>

        {result && (
          <div className="mt-4 p-4 bg-sky-50 rounded-lg border">
            <strong className="text-sky-700">Accented:</strong> {result}
          </div>
        )}
      </div>
    </div>
  );
}
