const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const hospitalRoutes = require("./routes/hospital.routes");

const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(morgan("dev"));

app.use("/api/hospitals", hospitalRoutes);

module.exports = app;