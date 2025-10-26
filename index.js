const express = require("express");
const phones = require("./phones.json");
const cors = require('cors');
const app = express();

const port = 5000;

app.use(cors())

app.get("/", (req, res) => {
  res.send("My Phone information is coming soon");
});

app.get("/phones", (req, res) => {
  res.send(phones);
});

app.get("/phones/:id", (req, res) => {
  const id = parseInt(req.params.id);

  const phone = phones.find((phone) => phone.id === id) || {};

  res.send(phone);

  console.log(" I need data for id", id);
});

app.listen(port, () => {
  console.log(`My Phone server is on port : ${port}`);
});
