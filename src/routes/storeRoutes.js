const express = require("express");

const {
    createStore,
    getAllStores,
    getStoreById,
    updateStore,
    deleteStore
} = require("../controllers/storeController");
const verifyToken = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");


const router = express.Router();

router.post("/",verifyToken,authorize("ADMIN"),createStore);
router.get("/",verifyToken,authorize("ADMIN","USER","STORE_OWNER"),getAllStores);
router.get("/:id",getStoreById);
router.put("/:id", updateStore);
router.delete("/:id", deleteStore);

module.exports = router;