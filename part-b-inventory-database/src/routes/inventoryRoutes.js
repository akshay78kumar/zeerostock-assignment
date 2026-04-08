const express = require("express");
const {
  createInventory,
  getInventory,
  getInventoryGroupedBySupplier
} = require("../controllers/inventoryController");

const router = express.Router();

router.post("/inventory", createInventory);
router.get("/inventory", getInventory);
router.get("/inventory/grouped-by-supplier", getInventoryGroupedBySupplier);

module.exports = router;
