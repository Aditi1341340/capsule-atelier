const cards = document.querySelectorAll(".card");
const filterButtons = document.querySelectorAll(".filter-btn");
const savedCountEl = document.getElementById("saved-count");
const toastEl = document.getElementById("toast");

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toastEl.classList.remove("show"), 1800);
}

// Filter buttons
filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.dataset.filter;

    cards.forEach((card) => {
      const categories = card.dataset.category.split(" ");
      card.style.display =
        filter === "all" || categories.includes(filter) ? "flex" : "none";
    });
  });
});

// Save button + copy hex swatch
document.getElementById("moodboard-grid").addEventListener("click", (e) => {
  const swatchBtn = e.target.closest(".swatch");
  if (swatchBtn) {
    const hex = swatchBtn.dataset.hex;
    navigator.clipboard.writeText(hex).then(() => {
      showToast(`Copied ${hex} to clipboard`);
    });
    return;
  }

  const saveBtn = e.target.closest(".save-btn");
  if (saveBtn) {
    saveBtn.classList.toggle("saved");
    saveBtn.textContent = saveBtn.classList.contains("saved") ? "Saved ✓" : "+ Save";
    const totalSaved = document.querySelectorAll(".save-btn.saved").length;
    savedCountEl.textContent = totalSaved;
  }
});