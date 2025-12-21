const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// POST new request
app.post("/api/test-api", async (req, res) => {
  const { url, method } = req.body;

  if (!url || !method) {
    res.status(500).json({ error: "URL and method are required" });
  }

  try {
    console.log(`Url: ${url}\nMethod: ${method}\n\n`);
    const response = await fetch(url, { method });
    const data = await response.text();

    res.json({
      status: response.status,
      body: data
    });
  } catch {
    res.status(500).json({ error: "Request failed" });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

