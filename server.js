const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const morgan = require("morgan");

const connectDB = require("./config/db");
const loggerMiddleware = require("./middleware/loggerMiddleware");
const errorMiddleware = require("./middleware/errorMiddleware");

dotenv.config();

connectDB();

const app = express();

const studentRoutes = require("./routes/studentRoutes");


// Built-in Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


// Third-party Middleware
app.use(cors());
app.use(morgan("dev"));


// Custom Middleware
app.use(loggerMiddleware);


// Home Route
app.get("/", (req, res) => {
  res.json({
    appName: process.env.APP_NAME,
    message: "Student Backend Server is Running..."
  });
});


// Student Routes
app.use("/students", studentRoutes);


// Invalid Route Handler (404)
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Route Not Found"
  });
});


// Global Error Handler
app.use(errorMiddleware);


const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});