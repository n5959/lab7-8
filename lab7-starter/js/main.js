// Lab 7: Campus Cafe page (index.html).
// no AI was used in the completion of this lab

// ---------- Elements ----------
const pageTitle = document.querySelector("#pageTitle");
const note = document.querySelector("#note");
const noteBtn = document.querySelector("#noteBtn");
const themeBtn = document.querySelector("#themeBtn");
const tourList = document.querySelector("#tourList");
const savedCount = document.querySelector("#savedCount");
const filters = document.querySelector("#filters");
const searchBox = document.querySelector("#searchBox");
const count = document.querySelector("#count");

// ---------- PART B: CHANGE THE PAGE ----------

// Set the page heading with textContent
pageTitle.textContent = "UTM Campus Cafe";

function toggleNote() {
  note.classList.toggle("d-none");
  const isHidden = note.classList.contains("d-none");
  noteBtn.textContent = isHidden ? "Show note" : "Hide note";
  noteBtn.setAttribute("aria-expanded", String(!isHidden));
}
noteBtn.addEventListener("click", toggleNote);

function toggleTheme() {
  const html = document.documentElement;
  const isDark = html.getAttribute("data-bs-theme") === "dark";
  html.setAttribute("data-bs-theme", isDark ? "light" : "dark");
  themeBtn.textContent = isDark ? "Dark mode" : "Light mode";
  themeBtn.setAttribute("aria-pressed", String(!isDark));
}
themeBtn.addEventListener("click", toggleTheme);

// ---------- PART C: CARDS FROM THE ARRAY ----------

const savedIds = new Set();

function priceLabel(price) {
  if (price === 0) {
    return "Free";
  } else if (price < 5) {
    return "Under $5";
  } else {
    return "$" + price;
  }
}

function cardHTML(item) {
  const isSaved = savedIds.has(item.id);
  return `
    <div class="col-12 md:col-6 lg:col-4">
      <div class="card h-100 ${isSaved ? "is-saved" : ""}">
        <div class="card-body">
          <h2 class="h5">${item.title}</h2>
          <p class="mb-1">Category: ${item.category}</p>
          <p class="mb-3">Price: ${priceLabel(item.price)}</p>
          <button type="button" class="btn-subtle theme-primary save-btn"
            data-id="${item.id}" aria-pressed="${isSaved}">${isSaved ? "Saved" : "Save"}</button>
        </div>
      </div>
    </div>`;
}

function render(list) {
  tourList.innerHTML = list.map(cardHTML).join("");
}

function updateSavedCount() {
  savedCount.textContent = savedIds.size;
}

function handleSaveClick(event) {
  const button = event.target.closest(".save-btn");
  if (!button) {
    return;
  }
  const id = Number(button.dataset.id);
  const card = button.closest(".card");

  if (savedIds.has(id)) {
    savedIds.delete(id);
  } else {
    savedIds.add(id);
  }

  const isSaved = savedIds.has(id);
  card.classList.toggle("is-saved", isSaved);
  button.textContent = isSaved ? "Saved" : "Save";
  button.setAttribute("aria-pressed", String(isSaved));
  updateSavedCount();
}
tourList.addEventListener("click", handleSaveClick);

// ---------- PART D: FILTER AND SEARCH ----------

let activeCategory = "All";
let query = "";

function update() {
  const shown = items.filter((item) => {
    const matchesCategory = activeCategory === "All" || item.category === activeCategory;
    const matchesQuery = item.title.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });

  render(shown);

  if (shown.length === 0) {
    count.textContent = "No items match your search. Try another word or category.";
  } else {
    count.textContent = `Showing ${shown.length} of ${items.length} items`;
  }
}

function handleFilterClick(event) {
  const button = event.target.closest(".filter-btn");
  if (!button) {
    return;
  }
  activeCategory = button.dataset.category;

  const allButtons = filters.querySelectorAll(".filter-btn");
  for (const btn of allButtons) {
    const isActive = btn === button;
    btn.classList.toggle("is-active", isActive);
    btn.setAttribute("aria-pressed", String(isActive));
  }
  update();
}
filters.addEventListener("click", handleFilterClick);

function handleSearch() {
  query = searchBox.value.trim().toLowerCase();
  update();
}
searchBox.addEventListener("input", handleSearch);

// ---------- Start ----------
update();
updateSavedCount();
