const Inventory = require("../models/Inventory");
const Removed = require("../models/Removed");


// =======================================
// Add Item to Storage
// POST /add-to-store
// =======================================

const addToStorage = async (req, res) => {

    try {

        const { itemName, quantity } = req.body;

        let item = await Inventory.findOne({ itemName });

        if (item) {

            item.quantity += Number(quantity);

            await item.save();

        } else {

            item = await Inventory.create({

                itemName,

                quantity: Number(quantity)

            });

        }

        res.status(201).json({

            success: true,

            message: "Item Added Successfully",

            data: item

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};


// =======================================
// Remove Item From Storage
// POST /remove-from-store
// =======================================

const removeFromStorage = async (req, res) => {

    try {

        const { itemName, quantity } = req.body;

        const item = await Inventory.findOne({ itemName });

        if (!item) {

            return res.status(404).json({

                success: false,

                message: "Item Not Found"

            });

        }

        if (item.quantity < quantity) {

            return res.status(400).json({

                success: false,

                message: "Not Enough Quantity Available"

            });

        }

        item.quantity -= Number(quantity);

        await item.save();

        const removedItem = await Removed.create({

            itemName,

            quantity: Number(quantity),

            entryType: "Remove from Storage"

        });

        res.status(200).json({

            success: true,

            message: "Item Removed Successfully",

            data: removedItem

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};


// =======================================
// Get All Storage Items
// GET /storage-items
// =======================================

const getStorageItems = async (req, res) => {

    try {

        const items = await Inventory.find();

        res.status(200).json({

            success: true,

            data: items

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};


// =======================================
// Get All Removed Items
// GET /dispatched-from-store
// =======================================

const getRemovedItems = async (req, res) => {

    try {

        const items = await Removed.find();

        res.status(200).json({

            success: true,

            data: items

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};


// =======================================
// Export Controllers
// =======================================

module.exports = {

    addToStorage,

    removeFromStorage,

    getStorageItems,

    getRemovedItems

};