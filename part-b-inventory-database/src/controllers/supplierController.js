const { dbRun } = require("../db/connection");

async function createSupplier(req, res) {
  const { name, city } = req.body;

  if (!name || !city) {
    return res.status(400).json({ message: "name and city are required" });
  }

  try {
    const result = await dbRun(
      "INSERT INTO suppliers (name, city) VALUES (?, ?)",
      [name.trim(), city.trim()]
    );

    return res.status(201).json({
      id: result.lastID,
      name: name.trim(),
      city: city.trim()
    });
  } catch (error) {
    return res.status(500).json({ message: "Failed to create supplier" });
  }
}

module.exports = {
  createSupplier
};
