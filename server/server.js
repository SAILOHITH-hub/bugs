require("dotenv").config();
console.log("MONGO_URI loaded:", Boolean(process.env.MONGO_URI));
console.log("MONGO_URI starts correctly:",
  process.env.MONGO_URI?.startsWith("mongodb://") ||
  process.env.MONGO_URI?.startsWith("mongodb+srv://")
);
const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const userRoutes = require("./routes/userRoutes");
const incidentRoutes = require("./routes/incidentRoutes");

const app = express();
app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:5173" }));
app.use(express.json({ limit: "1mb" }));

app.get("/api/health", (_req, res) => res.json({ success: true, message: "Bugs API is healthy" }));
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/incidents", incidentRoutes);

app.use((req, res) => res.status(404).json({ success: false, message: "Route not found" }));
app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(err.status || 500).json({ success: false, message: err.message || "Server error" });
});

const start = async () => {
  try {
    await connectDB();
    const port = process.env.PORT || 5000;
    app.listen(port, () => console.log(`Bugs API running on port ${port}`));
  } catch (error) {
    console.error("Unable to start API:", error.message);
    process.exit(1);
  }
};
start();
