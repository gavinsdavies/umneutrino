// Filters the news list by category and keeps the choice in the address,
// so a filtered view can be shared or reloaded.
const bar = document.querySelector("[data-filters]");
const buttons = [...bar.querySelectorAll("button")];

function apply(category) {
  const known = buttons.some((b) => b.dataset.filter === category);
  const active = known ? category : "all";
  buttons.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.filter === active)));
  document.querySelectorAll("[data-category]").forEach((item) => {
    item.hidden = active !== "all" && item.dataset.category !== active;
  });
  return active;
}

bar.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  const active = apply(button.dataset.filter);
  const url = new URL(window.location);
  if (active === "all") url.searchParams.delete("category");
  else url.searchParams.set("category", active);
  history.replaceState(null, "", url);
});

apply(new URLSearchParams(window.location.search).get("category"));
bar.hidden = false;
