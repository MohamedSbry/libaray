const express = require("express");
const app = express();
const cors = require("cors");
const mongoose = require("mongoose");
require("dotenv").config();
const httpStatusText = require("./utils/httpStatusText");

const port = process.env.PORT; // ناخده من .env

// 1️⃣ Middlewares
app.use(express.json());
app.use(cors());

// 2️⃣ Routes
const userRoute = require("./routes/userRoutes");
const bookRoute = require("./routes/bookRoutes");
const authorRoute = require("./routes/authorRoutes");
 const borrowingRoute = require("./routes/borrowingRoutes");

app.use("/users", userRoute);
app.use("/books", bookRoute);
app.use("/authors", authorRoute);
app.use("/borrowing", borrowingRoute);

// 3️⃣ Not Found handler
app.use((req, res, next) => {
  res.status(404).json({
    status: httpStatusText.ERROR,
    message: "wrong URL",
  });
});

// 4️⃣ Error handler
app.use((err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  res
    .status(statusCode)
    .json({ status: httpStatusText.ERROR, message: err.message });
});

// 5️⃣ Database connection
mongoose
  .connect(process.env.URL)
  .then(() => {
    console.log("✅ Connected to MongoDB");
  })
  .catch((err) => {
    console.log({ "error in mongoose connect": err });
  });

// 6️⃣ Start server
app.listen(port, () => {
  console.log(`🚀 Server running on port ${port}`);
});
