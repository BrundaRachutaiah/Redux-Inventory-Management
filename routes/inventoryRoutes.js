const express = require("express");

const router = express.Router();

const {
    addToStorage,
    removeFromStorage,
    getStorageItems,
    getRemovedItems
} = require("../controllers/inventoryController");


// =======================================
// Add Item to Storage
// =======================================

router.post(
    "/add-to-store",
    addToStorage
);


// =======================================
// Remove Item From Storage
// =======================================

router.post(
    "/remove-from-store",
    removeFromStorage
);


// =======================================
// Get All Storage Items
// =======================================

router.get(
    "/storage-items",
    getStorageItems
);


// =======================================
// Get All Removed Items
// =======================================

router.get(
    "/dispatched-from-store",
    getRemovedItems
);


module.exports = router;