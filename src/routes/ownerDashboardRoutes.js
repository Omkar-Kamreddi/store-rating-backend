const express = require("express");
const router = express.Router();

const {
    getStoreOwnerDashboard
} = require("../controllers/ownerDashboardController");

router.get("/:storeId", getStoreOwnerDashboard);

module.exports = router;