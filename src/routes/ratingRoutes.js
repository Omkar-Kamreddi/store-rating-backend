const express = require("express");

const {
    createRating,
    getAllRatings,
    updateRating,
    getAverageRating,
    getUserRatings,
    getRatingById,
    deleteRating,
} = require("../controllers/ratingController");

const verifyToken = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", createRating);

router.get("/", getAllRatings);

router.get("/average/:storeId", getAverageRating);

router.get("/user/:userId", verifyToken, getUserRatings);

router.get("/:id", verifyToken, getRatingById);

router.put("/:id", verifyToken, updateRating);

router.delete("/:id", verifyToken, deleteRating);

module.exports = router;