const express = require("express");
const cors = require("cors");
const userRoutes = require("./routes/userRoutes");
const storeRoutes = require("./routes/storeRoutes");
const ratingRoutes = require("./routes/ratingRoutes");
const dashboardRoutes = require("./routes/dashboardRoutes");
const ownerDashboardRoutes = require("./routes/ownerDashboardRoutes");
const authRoutes = require("./routes/authRoutes");


const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/users",userRoutes);
app.use("/api/stores", storeRoutes);
app.use("/api/ratings", ratingRoutes);
app.use("/api/dashboard", dashboardRoutes);
app.use("/api/store-owner", ownerDashboardRoutes);
app.use("/api/login", authRoutes);

module.exports = app;