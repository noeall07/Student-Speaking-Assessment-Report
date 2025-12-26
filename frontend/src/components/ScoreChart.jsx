import React from "react";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

function ScoreChart({ scores }) {
  const data = {
    labels: ["Pronunciation", "Fluency", "Vocabulary", "Grammar"],
    datasets: [
      {
        label: "Score (out of 9)",
        data: Object.values(scores),
        backgroundColor: "#1976d2",
        borderRadius: 6
      }
    ]
  };

  const options = {
    responsive: true,
    scales: {
      y: {
        min: 0,
        max: 9,
        ticks: {
          stepSize: 1
        }
      }
    }
  };

  return (
    <div className="card">
      <h3>Skill-wise Performance</h3>
      <Bar data={data} options={options} />
    </div>
  );
}

export default ScoreChart;
