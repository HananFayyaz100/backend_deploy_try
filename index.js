// index.js
const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Hello World! Express is live 🚀");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log("Server running");
});
