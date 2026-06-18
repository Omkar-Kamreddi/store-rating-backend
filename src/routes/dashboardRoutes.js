const express = require("express");
const router = express.Router();

const {
    getDashboardStats
} = require("../controllers/dashboardController");

const verifyToken = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

// router.get("/", getDashboardStats);
router.get("/",verifyToken,authorize("ADMIN"),getDashboardStats);

module.exports = router;