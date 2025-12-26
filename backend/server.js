const express = require("express");
const cors = require("cors");

const app = express();
const data = require("./data.json");

app.use(cors());

// API endpoint
app.get("/api/report", (req, res) => {
  res.json(data);
});

// Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
