import React, { useEffect, useState } from "react";
import { fetchReport } from "./api";
import ScoreSummary from "./components/ScoreSummary";
import ScoreChart from "./components/ScoreChart";

function App() {
  const [report, setReport] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchReport()
      .then(data => setReport(data))
      .catch(() => setError("Failed to load assessment report"));
  }, []);

  if (error) return <p className="error">{error}</p>;
  if (!report) return <p className="loading">Loading report...</p>;

  return (
    <div className="container">
      <h1>Student Speaking Assessment Report</h1>
      <h2>{report.studentName}</h2>


      <ScoreSummary overallScore={report.overallScore} />

      <ScoreChart scores={report.scores} />
    </div>
  );
}

export default App;
