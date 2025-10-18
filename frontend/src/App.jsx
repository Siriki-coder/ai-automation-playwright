import React, { useState } from "react";

export default function App() {
  const [prompt, setPrompt] = useState("");
  const [reply, setReply] = useState("");
  const [loading, setLoading] = useState(false);

  async function sendPrompt(e) {
    e.preventDefault();
    if (!prompt.trim()) return;
    setLoading(true);
    setReply("");
    try {
      const res = await fetch(`${import.meta.env.VITE_API_BASE || "http://localhost:4000"}/api/ai`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt })
      });
      const data = await res.json();
      setReply(data.text || JSON.stringify(data));
    } catch (err) {
      setReply("Request failed: " + err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container">
      <h1>AI Automation — Playwright Demo</h1>
      <form onSubmit={sendPrompt}>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Write a short prompt..."
          rows={6}
          style={{ width: "100%" }}
        />
        <div style={{ marginTop: 10 }}>
          <button type="submit" disabled={loading || !prompt.trim()}>
            {loading ? "Thinking..." : "Send to AI"}
          </button>
        </div>
      </form>

      <section style={{ marginTop: 20 }}>
        <h2>AI Reply</h2>
        <pre data-testid="ai-reply" style={{ background: "#f4f4f4", padding: 12 }}>{reply}</pre>
      </section>
    </div>
  );
}
