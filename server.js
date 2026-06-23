const express = require("express");

const app = express();
app.get("/", (_req, res) => res.send("node-port-compose — port from docker-compose ports"));

const port = process.env.PORT || 6000;
app.listen(port, () => console.log(`listening on ${port}`));
