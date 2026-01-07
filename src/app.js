const express = require("express");
const app = express();

const { serviceConfig } = require("./Config");

app.get("/", (req, res) => {
  res.send("Hello World!");
});

app.listen(serviceConfig.PORT, () => {
  console.log(`🚀 Example app listening on port ${serviceConfig.PORT}`);
});
