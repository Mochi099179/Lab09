async function loadBooks(q = "") {
  const url = q ? `/books?q=${encodeURIComponent(q)}` : "/books";
  const res = await fetch(url);
  const books = await res.json();

  const el = document.getElementById("book-list");
  el.innerHTML = books
    .map(
      (b) => `
      <div style="display:flex;justify-content:space-between;align-items:center;gap:12px">
        <span>${b.bookNo}. ${b.bookName}</span>
        <button data-bookno="${b.bookNo}" class="delete-btn">Delete</button>
      </div>
    `
    )
    .join("");

  // bind delete buttons
  document.querySelectorAll(".delete-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const bookNo = btn.getAttribute("data-bookno");
      if (!bookNo) return;

      const ok = confirm(`Delete bookNo ${bookNo}?`);
      if (!ok) return;

      const delRes = await fetch(`/books/${bookNo}`, { method: "DELETE" });
      if (!delRes.ok) {
        alert(await delRes.text());
        return;
      }

      // reload list (keep current search)
      const searchEl = document.getElementById("search");
      const q = searchEl ? searchEl.value : "";
      loadBooks(q);
    });
  });
}

window.addEventListener("DOMContentLoaded", () => {
  loadBooks();

  const searchEl = document.getElementById("search");
  if (searchEl) {
    searchEl.addEventListener("input", (e) => {
      loadBooks(e.target.value);
    });
  }
});