import { initLayout, escapeHtml } from "../main.js";
import { GLOSSARY, GLOSSARY_GROUPS } from "../../assets/data/glossary.js";

initLayout({ active: "glossary" });

const host = document.getElementById("glossaryContent");
const searchInput = document.getElementById("glossarySearch");

const state = { group: "all", query: "" };

function foldVi(text) {
  return String(text)
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d");
}

function matches(item) {
  if (state.group !== "all" && item.group !== state.group) return false;
  const q = foldVi(state.query.trim());
  if (!q) return true;
  return (
    foldVi(item.term).includes(q) ||
    foldVi(item.en).includes(q) ||
    foldVi(item.def).includes(q)
  );
}

function render() {
  const items = GLOSSARY.filter(matches);
  const chips = ["all", ...GLOSSARY_GROUPS]
    .map(
      (g) => `<button type="button" class="mc-quiz-chip${g === state.group ? " is-active" : ""}" data-group="${escapeHtml(g)}">
        ${g === "all" ? "Tất cả" : escapeHtml(g)}
        <small>${g === "all" ? GLOSSARY.length : GLOSSARY.filter((t) => t.group === g).length}</small>
      </button>`
    )
    .join("");

  const cards = items.length
    ? items
        .map(
          (t) => `<article class="mc-gloss-card">
            <div class="mc-gloss-head">
              <h3 class="mc-gloss-term">${escapeHtml(t.term)}</h3>
              <span class="mc-gloss-en">${escapeHtml(t.en)}</span>
            </div>
            <span class="mc-gloss-group">${escapeHtml(t.group)}</span>
            <p class="mc-gloss-def">${escapeHtml(t.def)}</p>
            <p class="mc-gloss-ex">💡 ${escapeHtml(t.ex)}</p>
          </article>`
        )
        .join("")
    : `<p class="mc-gloss-empty">Không tìm thấy thuật ngữ phù hợp. Thử từ khóa khác nhé!</p>`;

  host.innerHTML = `<div class="mc-quiz-chiprow mc-gloss-chips">${chips}</div>
    <p class="mc-gloss-count">Hiển thị <strong>${items.length}</strong>/${GLOSSARY.length} thuật ngữ</p>
    <div class="mc-gloss-grid">${cards}</div>`;

  host.querySelectorAll("[data-group]").forEach((btn) =>
    btn.addEventListener("click", () => {
      state.group = btn.dataset.group;
      render();
    })
  );
}

searchInput.addEventListener("input", () => {
  state.query = searchInput.value;
  render();
});

render();
