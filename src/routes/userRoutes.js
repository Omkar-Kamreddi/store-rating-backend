const express = require("express");

const {
  createUser,
  getAllUsers,
  getUserById,
  updatePassword
} = require("../controllers/userController");

const router = express.Router();

router.post("/", createUser);
router.get("/", getAllUsers);
router.get("/:id", getUserById);
router.patch("/:id/password", updatePassword);


module.exports = router;