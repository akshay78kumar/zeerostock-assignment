const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 4000;

const inventory = require("./data/inventory.json");

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, "..", "frontend")));

app.get("/search", (req, res) => {
  const { q, category, minPrice, maxPrice } = req.query;

  const min = minPrice !== undefined && minPrice !== "" ? Number(minPrice) : undefined;
  const max = maxPrice !== undefined && maxPrice !== "" ? Number(maxPrice) : undefined;

  if ((min !== undefined && Number.isNaN(min)) || (max !== undefined && Number.isNaN(max))) {
    return res.status(400).json({ message: "Price values must be numbers" });
  }

  if (min !== undefined && max !== undefined && min > max) {
    return res.status(400).json({ message: "Invalid price range: minPrice cannot be greater than maxPrice" });
  }

  let results = [...inventory];

  if (q && q.trim() !== "") {
    const query = q.trim().toLowerCase();
    results = results.filter((item) => item.productName.toLowerCase().includes(query));
  }

  if (category && category.trim() !== "") {
    const normalizedCategory = category.trim().toLowerCase();
    results = results.filter((item) => item.category.toLowerCase() === normalizedCategory);
  }

  if (min !== undefined) {
    results = results.filter((item) => item.price >= min);
  }

  if (max !== undefined) {
    results = results.filter((item) => item.price <= max);
  }

  return res.json(results);
});

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "..", "frontend", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Part A server running at http://localhost:${PORT}`);
});
