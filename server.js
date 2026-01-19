const express = require("express");
const bodyParser = require("body-parser");
const execute = require("./execute");

const app = express();
app.use(bodyParser.json());

app.post("/execute", execute);

// Required dummy endpoints
app.post("/save", (req, res) => res.sendStatus(200));
app.post("/validate", (req, res) => res.sendStatus(200));
app.post("/publish", (req, res) => res.sendStatus(200));

app.listen(3000, () => console.log("Server running on port 3000"));
