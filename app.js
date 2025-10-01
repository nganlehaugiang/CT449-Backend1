// Le Kim Ngan DC21V7N604

const express = require("express");
const cors = require("cors");
const ApiError = require("./api-error");

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/contacts", require("./routes/contact.route"));

// Forward errors
app.use((req, res, next) => {
  return next(new ApiError(404, "Resource not found"));
});

// Catch errors
app.use((err, req, res, next) => {
  return res.status(err.code || 500).json({
    message: err.message || "Internal Server Error",
  });
});

module.exports = app;
