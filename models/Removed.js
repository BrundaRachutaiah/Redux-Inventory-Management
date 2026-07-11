const mongoose = require("mongoose");

const removedSchema = new mongoose.Schema(
  {
    itemName: {
      type: String,
      required: true,
      trim: true
    },
    quantity: {
      type: Number,
      required: true
    },
    entryType: {
      type: String,
      default: "Remove from Storage"
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Removed", removedSchema);