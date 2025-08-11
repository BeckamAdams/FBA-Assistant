
// health-server.js
import express from "express";

const app = express();
const port = process.env.PORT || 8080;

app.get("/health", (req, res) => {
  res.type("text/plain").send("✅ App container is running");
});

app.listen(port, "0.0.0.0", () => {
  console.log(`Health server running on port ${port}`);
  console.log(`Try opening: http://localhost:${port}/health`);
});
