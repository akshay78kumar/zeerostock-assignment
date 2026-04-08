const { dbRun, dbGet, dbAll } = require("../db/connection");

async function createInventory(req, res) {
  const { supplier_id, product_name, quantity, price } = req.body;

  if (!supplier_id || !product_name || quantity === undefined || price === undefined) {
    return res.status(400).json({ message: "supplier_id, product_name, quantity and price are required" });
  }

  if (Number(quantity) < 0) {
    return res.status(400).json({ message: "Quantity must be 0 or more" });
  }

  if (Number(price) <= 0) {
    return res.status(400).json({ message: "Price must be greater than 0" });
  }

  try {
    const supplier = await dbGet("SELECT id FROM suppliers WHERE id = ?", [supplier_id]);

    if (!supplier) {
      return res.status(400).json({ message: "Invalid supplier_id" });
    }

    const result = await dbRun(
      "INSERT INTO inventory (supplier_id, product_name, quantity, price) VALUES (?, ?, ?, ?)",
      [supplier_id, product_name.trim(), Number(quantity), Number(price)]
    );

    return res.status(201).json({
      id: result.lastID,
      supplier_id: Number(supplier_id),
      product_name: product_name.trim(),
      quantity: Number(quantity),
      price: Number(price)
    });
  } catch (error) {
    return res.status(500).json({ message: "Failed to create inventory item" });
  }
}

async function getInventory(req, res) {
  try {
    const rows = await dbAll(
      `SELECT i.id, i.supplier_id, s.name AS supplier_name, s.city AS supplier_city,
              i.product_name, i.quantity, i.price
       FROM inventory i
       JOIN suppliers s ON s.id = i.supplier_id
       ORDER BY i.id ASC`
    );

    return res.json(rows);
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch inventory" });
  }
}

async function getInventoryGroupedBySupplier(req, res) {
  try {
    const rows = await dbAll(
      `SELECT s.id AS supplier_id, s.name AS supplier_name, s.city,
              COALESCE(SUM(i.quantity * i.price), 0) AS total_inventory_value
       FROM suppliers s
       LEFT JOIN inventory i ON s.id = i.supplier_id
       GROUP BY s.id, s.name, s.city
       ORDER BY total_inventory_value DESC`
    );

    return res.json(rows);
  } catch (error) {
    return res.status(500).json({ message: "Failed to fetch grouped inventory" });
  }
}

module.exports = {
  createInventory,
  getInventory,
  getInventoryGroupedBySupplier
};
