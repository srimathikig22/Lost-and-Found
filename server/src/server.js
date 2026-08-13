require("dotenv").config();
const cors = require("cors");
const path = require("path");
const lostItemRoutes = require("./routes/lostItemRoutes");
const express = require("express");
const connectDB = require("./config/db");

const authRoutes = require("./routes/authRoutes");

const foundItemRoutes = require("./routes/foundItemRoutes");
const claimRoutes = require("./routes/claimRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const adminRoutes = require("./routes/adminRoutes");
const app = express();

app.use(cors());
app.use(
  cors({
    origin: [
      "http://localhost:3000",
      "http://localhost:5173",
      "https://lost-and-found-git-main-srimathi2.vercel.app",
    ],
    credentials: true,
  }),
);

// Middleware
app.use(express.json());

app.use("/uploads", express.static("uploads"));

app.use("/api/auth", authRoutes);

app.use("/api/lost-items", lostItemRoutes);

app.use("/api/found-items", foundItemRoutes);
app.use("/api/claims", claimRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/admin", adminRoutes);
// Connect MongoDB
connectDB();

// Test Route
app.get("/", (req, res) => {
  res.send("Lost & Found API Running");
});

// Start Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

//temporary
const protect = require("./middleware/authMiddleware");

app.get("/profile", protect, (req, res) => {
  res.json({
    message: "Protected Route",
    user: req.user,
  });
});
