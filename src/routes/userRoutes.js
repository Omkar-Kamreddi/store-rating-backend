const express = require("express");

const {
  createUser,
  getAllUsers,
  getUserById,
  updatePassword,
  deleteUser
} = require("../controllers/userController");

const router = express.Router();

router.post("/", createUser);
router.get("/", getAllUsers);
router.get("/:id", getUserById);
router.patch("/:id/password", updatePassword);
router.delete("/:id", deleteUser);


module.exports = router;