# Part B: Inventory Database + APIs

## Tech Stack
- Backend: Node.js, Express
- Database: SQLite (via sqlite3 package)

## Why SQL
- Supplier-to-inventory is a clear one-to-many relationship.
- SQL constraints and foreign keys make validation and grouped reporting straightforward.

## Database Schema
### suppliers
- id (PK)
- name
- city

### inventory
- id (PK)
- supplier_id (FK -> suppliers.id)
- product_name
- quantity (>= 0)
- price (> 0)

## APIs
- POST /supplier
- POST /inventory
- GET /inventory
- GET /inventory/grouped-by-supplier

## Rules Implemented
- Inventory must have valid supplier_id
- quantity must be >= 0
- price must be > 0

## Required Grouped Query
- Returns all suppliers grouped with total inventory value
- total_inventory_value = SUM(quantity * price)
- Sorted descending by total_inventory_value

## Optimization Suggestion
- Add index on inventory.supplier_id to speed join and grouped query.

## Run Locally
1. Open terminal in part-b-inventory-database.
2. Install dependencies:
   npm install
3. Start server:
   npm start
4. Base URL:
   http://localhost:5000

## Sample Requests
### Create supplier
POST /supplier
{
  "name": "ABC Traders",
  "city": "Nashik"
}

### Create inventory
POST /inventory
{
  "supplier_id": 1,
  "product_name": "Office Chair",
  "quantity": 20,
  "price": 120
}

## Deploy Backend (Render)
Option 1 (recommended): use root render.yaml in this repository and create a Blueprint in Render.

Option 2 (manual service setup):
1. Create a new Web Service in Render from your GitHub repo.
2. Root Directory: part-b-inventory-database
3. Build Command: npm install
4. Start Command: npm start
5. Deploy.
