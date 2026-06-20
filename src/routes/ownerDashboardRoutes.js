
const express = require("express");
const router = express.Router();



const {
    getStoreOwnerDashboard,
} = require("../controllers/ownerDashboardController");

const verifyToken = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

router.get(
    "/dashboard",
    verifyToken,
    authorize("STORE_OWNER"),
    getStoreOwnerDashboard,
);

module.exports = router;
