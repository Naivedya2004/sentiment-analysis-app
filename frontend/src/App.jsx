import { useState } from "react";

export default function App() {
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState("");

  const predictSentiment = async text => {
    const res = await fetch("http://localhost:8000/predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text })
    });
    if (!res.ok) throw new Error((await res.json()).error || res.status);
    return res.json();
  };

  const onSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setErr("");
    setResult(null);
    try {
      const r = await predictSentiment(text);
      setResult(r);
    } catch (e) {
      setErr(e.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      background:
        "linear-gradient(120deg, #DEF7FA 0%, #D3C0F3 100%)"
    }}>
      <div style={{
        maxWidth: 400,
        width: "100%",
        background: "#fff",
        boxShadow: "0 8px 36px #A58BB7A8",
        borderRadius: 18,
        padding: "36px 32px"
      }}>
        <h2 style={{ fontWeight: 700, fontSize: 27, color: "#5A189A" }}>
          Sentiment Analyzer
        </h2>
        <form onSubmit={onSubmit}>
          <textarea
            rows={5}
            style={{
              width: "100%",
              marginTop: 16,
              padding: 14,
              fontSize: 16,
              borderRadius: 8,
              border: "1px solid #A58BB7",
              outline: "none",
              resize: "vertical"
            }}
            placeholder="Type a review, tweet, or comment..."
            value={text}
            onChange={e => setText(e.target.value)}
          />
          <button
            disabled={loading || !text.trim()}
            type="submit"
            style={{
              width: "100%",
              padding: "14px",
              marginTop: 18,
              fontSize: 18,
              color: "#fff",
              background: loading ? "#7D2AE8" : "linear-gradient(90deg,#5A189A,#7D2AE8 90%)",
              border: "none",
              borderRadius: 9,
              cursor: loading ? "not-allowed" : "pointer",
              boxShadow: "0 3px 12px #7D2AE822",
              transition: "0.2s"
            }}
          >
            {loading ? "Analyzing..." : "Analyze Sentiment"}
          </button>
        </form>
        {err && <div style={{ color: "#D7263D", margin: "18px 0 0" }}>{err}</div>}
        {result && (
          <div style={{
            marginTop: 24,
            padding: "18px 14px",
            borderRadius: 8,
            background: {
              positive: "#DEF7FA",
              negative: "#FFD1D1",
              neutral: "#FFF8E1"
            }[result.label] || "#EFEFEF",
            boxShadow: "0 2px 12px #A58BB722",
            border: `2.5px solid ${
              result.label === "positive"
                ? "#19B871"
                : result.label === "negative"
                ? "#D7263D"
                : "#FFC300"
            }`,
            fontWeight: 600,
            fontSize: 18,
            color: {
              positive: "#19B871",
              negative: "#D7263D",
              neutral: "#FFC300"
            }[result.label] || "#333"
          }}>
            <div>Sentiment: <span>{result.label.toUpperCase()}</span></div>
            <div style={{ fontWeight: 400, fontSize: 15, marginTop: 5 }}>
              "{result.text}"
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
