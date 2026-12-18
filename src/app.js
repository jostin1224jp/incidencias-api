const express = require("express");
const incidenciaRoutes = require("./routes/incidenciaRoutes");
const logger = require("./middleware/logger");
const notFound = require("./middleware/notFound");

const app = express();

app.use(express.json());
app.use(logger);
app.use("/api", incidenciaRoutes);
app.use(notFound);

module.exports = app;
