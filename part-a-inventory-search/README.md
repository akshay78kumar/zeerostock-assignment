# Part A: Inventory Search API + UI

## Tech Stack
- Backend: Node.js, Express
- Frontend: HTML, CSS, JavaScript
- Data source: Static JSON file

## Features
- GET /search API
- Filters: q, category, minPrice, maxPrice
- Case-insensitive name search
- Combined filtering support
- Invalid price-range handling
- Frontend search form with table view
- No results state

## Search Logic
1. Start with full inventory dataset.
2. If q is provided, do case-insensitive partial match on productName.
3. If category is provided, filter exact category match (case-insensitive).
4. If minPrice is provided, keep price >= minPrice.
5. If maxPrice is provided, keep price <= maxPrice.
6. If minPrice > maxPrice, return 400 with friendly error message.

## Performance Improvement (for large datasets)
- Move data to a database and add an index on searchable fields (product_name, category, price), then add pagination.

## Run Locally
1. Open terminal in part-a-inventory-search/backend.
2. Install dependencies:
   npm install
3. Start server:
   npm start
4. Open:
   http://localhost:4000

## API Examples
- /search
- /search?q=chair
- /search?category=Furniture
- /search?minPrice=100&maxPrice=300
- /search?q=desk&category=Furniture&minPrice=100&maxPrice=300

## Deploy Frontend (Vercel)
1. Push this repository to GitHub.
2. Import the repository in Vercel.
3. Set Root Directory to part-a-inventory-search/frontend.
4. Framework Preset: Other.
5. Build Command: leave empty.
6. Output Directory: leave empty.
7. Deploy.

## Connect Frontend to Render Backend
After Part A backend is deployed on Render, open frontend file part-a-inventory-search/frontend/config.js and set:

window.API_BASE_URL = "https://your-part-a-backend.onrender.com";

Then commit and push again so Vercel picks the change.
