const express = require("express");
const cors = require("cors");

require("./db/connection");

const supplierRoutes = require("./routes/supplierRoutes");
const inventoryRoutes = require("./routes/inventoryRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Part B API is running" });
});

app.use(supplierRoutes);
app.use(inventoryRoutes);

app.listen(PORT, () => {
  console.log(`Part B server running at http://localhost:${PORT}`);
});
