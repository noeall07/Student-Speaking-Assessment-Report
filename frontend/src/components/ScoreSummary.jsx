import React from "react";

function getFeedback(score) {
  if (score >= 8) return "Excellent performance with strong control.";
  if (score >= 6) return "Good performance with minor inaccuracies.";
  return "Needs improvement. Focus on fluency and accuracy.";
}

function ScoreSummary({ overallScore }) {
  return (
    <div className="card">
      <h3>Overall Speaking Score</h3>

      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        <div
          style={{
            fontSize: "48px",
            fontWeight: "bold",
            color: "#2e7d32"
          }}
        >
          {overallScore}
          <span style={{ fontSize: "20px", color: "#777" }}> / 9</span>
        </div>

        <p style={{ margin: 0, color: "#555", fontSize: "16px" }}>
          {getFeedback(overallScore)}
        </p>
      </div>
    </div>
  );
}

export default ScoreSummary;
