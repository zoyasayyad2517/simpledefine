'use client';
export const dynamic = "force-static";
import React, { useState } from "react";

export default function Home() {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [level, setLevel] = useState("teen");

  async function handleSearch(e) {
    e.preventDefault();
    if (!query.trim()) return;
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch("/api/define", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ word: query, level }),
      });
      const data = await res.json();
      setResult(data);
    } catch (err) {
      console.error(err);
      setResult({ error: "Failed to get definition." });
    } finally {
      setLoading(false);
    }
  }

  function speak(text) {
    if (!("speechSynthesis" in window)) {
      alert("Speech not supported in this browser.");
      return;
    }
    const utter = new SpeechSynthesisUtterance(text);
    utter.rate = 0.95;
    window.speechSynthesis.speak(utter);
  }

  return (
    <main className="relative min-h-screen bg-gradient-to-b from-[#0d1117] via-[#0a192f] to-[#000000] text-[#cbd5e1] font-[Orbitron] p-8 overflow-hidden">
      
      {/* Floating neon stars */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="animate-pulse absolute top-10 left-20 w-2 h-2 bg-[#38bdf8] rounded-full opacity-70 blur-[1px]" />
        <div className="animate-ping absolute top-1/2 right-40 w-3 h-3 bg-[#7dd3fc] rounded-full opacity-70 blur-[1px]" />
        <div className="animate-pulse absolute bottom-10 left-1/3 w-1.5 h-1.5 bg-[#38bdf8] rounded-full opacity-60 blur-[1px]" />
      </div>

      {/* Main container */}
      <div className="relative z-10 mx-auto max-w-3xl backdrop-blur-2xl bg-[#0f172a]/70 border border-[#1e293b] rounded-2xl shadow-[0_0_40px_rgba(56,189,248,0.3)] p-8">
        <h1 className="text-5xl font-extrabold text-[#93c5fd] drop-shadow-[0_0_12px_rgba(147,197,253,0.7)] text-center">
          SimpleDefine
        </h1>
        <p className="mt-2 text-center text-[#e2e8f0]">
          Plain, friendly word meanings — now with a touch of mystery.
        </p>

        {/* Search box */}
        <form onSubmit={handleSearch} className="mt-8 flex gap-3">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a word (e.g. photosynthesis, irony)"
            className="flex-1 rounded-lg border border-[#1e293b] bg-[#0f172a]/70 text-[#e2e8f0] p-3 shadow-inner focus:outline-none focus:ring-2 focus:ring-[#38bdf8] focus:border-[#38bdf8] placeholder-gray-500 transition"
          />
          <button
            type="submit"
            disabled={loading}
            className="rounded-lg bg-[#38bdf8]/80 hover:bg-[#38bdf8] text-black px-5 py-2 font-semibold shadow-[0_0_10px_rgba(56,189,248,0.5)] hover:shadow-[0_0_15px_rgba(56,189,248,0.8)] transition-all"
          >
            {loading ? "Thinking..." : "Define"}
          </button>
        </form>

        {/* Level selector */}
        <div className="mt-5 flex items-center gap-3">
          <label className="text-sm text-[#94a3b8] font-medium">Explain like:</label>
          <select
            value={level}
            onChange={(e) => setLevel(e.target.value)}
            className="rounded-md border border-[#1e293b] bg-[#1e293b]/60 p-2 text-[#e2e8f0] focus:ring-2 focus:ring-[#38bdf8] transition"
          >
            <option value="child">5-year-old</option>
            <option value="teen">10th grader</option>
            <option value="college">College student</option>
          </select>
        </div>

        {/* Result box */}
        {result && (
          <div className="mt-8 border border-[#1e293b] rounded-xl bg-[#0f172a]/60 p-6 shadow-[0_0_20px_rgba(56,189,248,0.3)] hover:shadow-[0_0_25px_rgba(56,189,248,0.4)] transition-all">
            {result.error ? (
              <p className="text-red-400">{result.error}</p>
            ) : (
              <>
                <div className="flex items-center justify-between">
                  <h2 className="text-3xl font-semibold text-[#93c5fd] drop-shadow-[0_0_8px_rgba(147,197,253,0.5)]">
                    {result.word}
                  </h2>
                  <button
                    onClick={() => speak(result.word)}
                    className="text-[#38bdf8] hover:text-[#7dd3fc] text-lg transition"
                  >
                    🔊
                  </button>
                </div>
                <p className="italic text-[#94a3b8] mt-1">{result.pos}</p>
                <p className="mt-4 text-[#f1f5f9] leading-relaxed">{result.simple}</p>
                {result.example && (
                  <p className="mt-4 text-[#7dd3fc] italic">Example: “{result.example}”</p>
                )}
                {result.related && result.related.length > 0 && (
                  <div className="mt-4">
                    <h3 className="text-sm font-medium text-[#93c5fd]">Related Words</h3>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {result.related.map((word) => (
                        <span
                          key={word}
                          className="rounded-full bg-[#38bdf8]/10 border border-[#38bdf8]/40 px-3 py-1 text-sm text-[#7dd3fc]"
                        >
                          {word}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>
    </main>
  );
}
