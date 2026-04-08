const form = document.getElementById("searchForm");
const qInput = document.getElementById("q");
const categorySelect = document.getElementById("category");
const minPriceInput = document.getElementById("minPrice");
const maxPriceInput = document.getElementById("maxPrice");
const message = document.getElementById("message");
const resultsBody = document.getElementById("resultsBody");
const apiBase = (window.API_BASE_URL || "").replace(/\/$/, "");

function getApiUrl(path) {
  return `${apiBase}${path}`;
}

function renderRows(items) {
  resultsBody.innerHTML = "";

  items.forEach((item) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${item.productName}</td>
      <td>${item.category}</td>
      <td>${item.price}</td>
      <td>${item.supplier}</td>
    `;
    resultsBody.appendChild(row);
  });
}

function buildQueryParams() {
  const params = new URLSearchParams();

  if (qInput.value.trim()) params.set("q", qInput.value.trim());
  if (categorySelect.value) params.set("category", categorySelect.value);
  if (minPriceInput.value !== "") params.set("minPrice", minPriceInput.value);
  if (maxPriceInput.value !== "") params.set("maxPrice", maxPriceInput.value);

  return params;
}

async function fetchResults() {
  message.textContent = "";
  const params = buildQueryParams();
  const url = getApiUrl(`/search${params.toString() ? `?${params.toString()}` : ""}`);

  try {
    const response = await fetch(url);
    const data = await response.json();

    if (!response.ok) {
      resultsBody.innerHTML = "";
      message.textContent = data.message || "Something went wrong.";
      return;
    }

    renderRows(data);
    message.textContent = data.length === 0 ? "No results found" : "";
  } catch (error) {
    resultsBody.innerHTML = "";
    message.textContent = "Unable to reach server.";
  }
}

async function loadCategories() {
  const response = await fetch(getApiUrl("/search"));
  const items = await response.json();
  const categories = [...new Set(items.map((item) => item.category))].sort();

  categories.forEach((category) => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categorySelect.appendChild(option);
  });
}

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  await fetchResults();
});

loadCategories().then(fetchResults);
