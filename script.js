//  Load years dynamically
const yearSelect = document.getElementById("yearSelect");
const currentYear = new Date().getFullYear();

for (let i = currentYear - 5; i <= currentYear + 5; i++) {
    let opt = document.createElement("option");
    opt.value = i;
    opt.textContent = i;
    yearSelect.appendChild(opt);
}

let allHolidays = [];

document.getElementById("findBtn").addEventListener("click", fetchHolidays);

// Fetch holidays from API
async function fetchHolidays() {
    const country = document.getElementById("countrySelect").value;
    const year = document.getElementById("yearSelect").value;
    const result = document.getElementById("result");

    if (!country || !year) {
        result.innerHTML = `<div class='no-data'>⚠️ Select country & year!</div>`;
        return;
    }

    result.innerHTML = `<div class='no-data'>⏳ Loading holidays...</div>`;

    try {
        const url = `https://date.nager.at/api/v3/PublicHolidays/${year}/${country}`;
        const res = await fetch(url);
        allHolidays = await res.json();

        renderHolidays();
    } catch {
        result.innerHTML = `<div class='no-data'>❌ Error loading data</div>`;
    }
}

// Search + Filter
const searchInput = document.getElementById("searchInput");
const typeFilter = document.getElementById("typeFilter");

searchInput.addEventListener("input", renderHolidays);
typeFilter.addEventListener("change", renderHolidays);

//  Render holidays with filters
function renderHolidays() {
    const result = document.getElementById("result");
    let keyword = searchInput.value.toLowerCase();
    let typeValue = typeFilter.value;

    let filtered = allHolidays.filter(h =>
        h.localName.toLowerCase().includes(keyword) ||
        h.name.toLowerCase().includes(keyword)
    );

    if (typeValue) filtered = filtered.filter(h => h.types.includes(typeValue));

    if (filtered.length === 0) {
        result.innerHTML = `<div class='no-data'>No holidays found</div>`;
        return;
    }

    result.innerHTML = filtered.map(h => `
        <div class="holiday">
            <div class="h-title">${h.localName}</div>
            <div class="h-date">📅 ${h.date}</div>
            <div class="tags">
                ${h.types.map(t => `<span class='tag'>${t}</span>`).join("")}
            </div>
        </div>
    `).join("");
}
