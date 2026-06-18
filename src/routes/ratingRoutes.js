const express = require("express");
const {
    createRating,
    getAllRatings,
    updateRating,
    getAverageRating
} = require("../controllers/ratingController");
const router = express.Router();
router.post("/", createRating);
router.get("/", getAllRatings);
router.put("/:id", updateRating);
router.get("/average/:storeId", getAverageRating);

module.exports = router;
