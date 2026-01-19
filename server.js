const express = require("express");
const bodyParser = require("body-parser");
const execute = require("./execute");

const app = express();
app.use(bodyParser.json());

// ✅ REQUIRED ROOT ENDPOINT
app.get("/", (req, res) => {
  res.status(200).send("SFMC WhatsApp DND Activity is running");
});

app.post("/execute", execute);

// Required dummy endpoints
app.post("/save", (req, res) => res.sendStatus(200));
app.post("/validate", (req, res) => res.sendStatus(200));
app.post("/publish", (req, res) => res.sendStatus(200));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
