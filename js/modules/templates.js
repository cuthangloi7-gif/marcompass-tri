import { initLayout, escapeHtml, showToast } from "../main.js";

initLayout({ active: "templates" });

const host = document.getElementById("templatesContent");
const LS = {
  canvas: "marcompass_tpl_canvas_v1",
  budget: "marcompass_tpl_budget_v1",
  checklist: "marcompass_tpl_checklist_v1"
};

const state = {
  tool: "canvas",
  canvas: load(LS.canvas, { goal: "", product: "", price: "", place: "", promotion: "", risk: "" }),
  budget: load(LS.budget, { total: 50000000, alloc: { ads: 40, kol: 20, content: 15, event: 15, reserve: 10 } }),
  checks: load(LS.checklist, {})
};

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? { ...fallback, ...JSON.parse(raw) } : fallback;
  } catch {
    return fallback;
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    showToast("Không lưu được vào trình duyệt (bộ nhớ đầy?).", "warning");
  }
}

const TOOLS = [
  { key: "canvas", label: "4P Canvas", emoji: "🧭" },
  { key: "budget", label: "Chia ngân sách", emoji: "💰" },
  { key: "checklist", label: "Checklist ra mắt", emoji: "✅" }
];

const BUDGET_CHANNELS = [
  { key: "ads", label: "Quảng cáo trả phí (FB/TikTok/Google)", emoji: "📣" },
  { key: "kol", label: "KOL / KOC / đại sứ", emoji: "🌟" },
  { key: "content", label: "Sản xuất nội dung", emoji: "🎬" },
  { key: "event", label: "Sự kiện / activation", emoji: "🎪" },
  { key: "reserve", label: "Dự phòng & test", emoji: "🧪" }
];

const CHECKLIST = [
  { group: "Trước khi chạy", items: [
    ["goal", "Xác định mục tiêu SMART (do được, đo được)"],
    ["seg", "Chọn phân khúc mục tiêu + viết insight"],
    ["pos", "Statement định vị và thông điệp chủ đạo"],
    ["mix", "Khóa phối thức 4P (sản phẩm–giá–kênh–message)"],
    ["kpi", "Bộ KPI + cách đo từng tuần"],
    ["budget", "Ngân sách phân bổ + ngưỡng dừng lỗ"]
  ]},
  { group: "Trong khi chạy", items: [
    ["creative", "A/B ít nhất 2 tiêu đề / 2 creative"],
    ["track", "Gắn pixel/UTM đầy đủ cho mọi link"],
    ["care", "Trực comment + kịch bản trả lời khủng hoảng"],
    ["tune", "Điều chỉnh ngân sách theo dữ liệu 48h/lần"],
    ["fund", "Theo dõi CAC/ROAS thực tế so với kế hoạch"]
  ]},
  { group: "Sau chiến dịch", items: [
    ["report", "Báo cáo tổng kết: số liệu – học được gì"],
    ["keep", "Quyết định retention: giữ liên lạc khách mới thế nào"],
    ["next", "Đề xuất vòng tiếp theo (scale / pivot / stop)"]
  ]}
];

/* ---------- Shell ---------- */
function renderShell() {
  const tabs = TOOLS.map(
    (t) => `<button type="button" class="mc-quiz-chip${t.key === state.tool ? " is-active" : ""}" data-tool="${t.key}">
      <span aria-hidden="true">${t.emoji}</span> ${escapeHtml(t.label)}
    </button>`
  ).join("");
  host.innerHTML = `<div class="mc-quiz-chiprow mc-tpl-tabs">${tabs}</div><div id="tplBody"></div>`;
  host.querySelectorAll("[data-tool]").forEach((btn) =>
    btn.addEventListener("click", () => {
      state.tool = btn.dataset.tool;
      renderShell();
    })
  );
  const body = document.getElementById("tplBody");
  if (state.tool === "canvas") renderCanvas(body);
  else if (state.tool === "budget") renderBudget(body);
  else renderChecklist(body);
}

/* ---------- 4P Canvas ---------- */
const CANVAS_FIELDS = [
  ["goal", "🎯 Mục tiêu chiến dịch", "Ví dụ: 400 đơn đầu trong 8 tuần, CAC ≤ 60.000đ"],
  ["product", "📦 Product — bán gì, khác gì?", "Lợi ích cốt lõi, danh mục, bao bì, điểm khác biệt"],
  ["price", "💰 Price — bao nhiêu, vì sao?", "Mức giá, chiến lược, ưu đãi, cơ sở định giá"],
  ["place", "🚚 Place — bán ở đâu?", "Kênh, điểm bán, độ phủ, logistics"],
  ["promotion", "📣 Promotion — nói gì, ở đâu?", "Thông điệp chủ đạo, kênh, hoạt động theo giai đoạn"],
  ["risk", "⚠️ Rủi ro & cách hóa giải", "Điều gì có thể hỏng? Plan B là gì?"]
];

function renderCanvas(body) {
  body.innerHTML = `<div class="mc-tpl-card mc-card">
    <h2 class="mc-quiz-title">🧭 4P Canvas</h2>
    <p class="mc-quiz-sub">Ô điền lập kế hoạch phối thức 4P cho một chiến dịch bất kỳ. Nội dung tự lưu vào trình duyệt của bạn.</p>
    ${CANVAS_FIELDS.map(
      ([key, label, ph]) => `<label class="mc-tpl-label" for="cv-${key}">${escapeHtml(label)}
        <textarea id="cv-${key}" class="form-control mc-textarea mc-tpl-area" data-cv="${key}" placeholder="${escapeHtml(ph)}">${escapeHtml(state.canvas[key] || "")}</textarea>
      </label>`
    ).join("")}
    <div class="mc-tpl-actions">
      <button type="button" class="mc-btn mc-btn-primary" id="cvSave">💾 Lưu nháp</button>
      <button type="button" class="mc-btn mc-btn-outline" id="cvExport">⬇️ Xuất file .txt</button>
      <button type="button" class="mc-btn mc-btn-outline" id="cvClear">🗑️ Xóa hết</button>
    </div>
  </div>`;

  body.querySelectorAll("[data-cv]").forEach((ta) =>
    ta.addEventListener("input", () => {
      state.canvas[ta.dataset.cv] = ta.value;
    })
  );
  document.getElementById("cvSave").addEventListener("click", () => {
    save(LS.canvas, state.canvas);
    showToast("Đã lưu 4P Canvas vào trình duyệt.", "success");
  });
  document.getElementById("cvClear").addEventListener("click", () => {
    state.canvas = { goal: "", product: "", price: "", place: "", promotion: "", risk: "" };
    save(LS.canvas, state.canvas);
    renderShell();
    showToast("Đã xóa nội dung canvas.", "warning");
  });
  document.getElementById("cvExport").addEventListener("click", () => {
    const text = CANVAS_FIELDS.map(([k, l]) => `${l}\n${state.canvas[k] || "—"}`).join("\n\n");
    const blob = new Blob([`MARCOMPASS 4P CANVAS\n${new Date().toLocaleString("vi-VN")}\n\n${text}`], { type: "text/plain;charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "4p-canvas-marcompass.txt";
    a.click();
    URL.revokeObjectURL(a.href);
  });
}

/* ---------- Budget planner ---------- */
function fmtVnd(n) {
  return new Intl.NumberFormat("vi-VN").format(Math.round(n)) + "đ";
}

function renderBudget(body) {
  const total = Number(state.budget.total) || 0;
  const sumPct = BUDGET_CHANNELS.reduce((s, c) => s + (Number(state.budget.alloc[c.key]) || 0), 0);
  body.innerHTML = `<div class="mc-tpl-card mc-card">
    <h2 class="mc-quiz-title">💰 Máy chia ngân sách truyền thông</h2>
    <p class="mc-quiz-sub">Nhập tổng ngân sách, kéo thanh trượt từng kênh — số tiền hiện ra ngay.</p>
    <label class="mc-tpl-label" for="bgTotal">Tổng ngân sách (VNĐ)
      <input type="number" min="0" step="1000000" id="bgTotal" class="form-control" value="${total}">
    </label>
    ${BUDGET_CHANNELS.map(
      (c) => `<div class="mc-bg-row">
        <div class="mc-bg-head"><span>${c.emoji} ${escapeHtml(c.label)}</span>
          <strong class="mc-bg-amt">${fmtVnd((total * (state.budget.alloc[c.key] || 0)) / 100)}</strong></div>
        <input type="range" min="0" max="100" step="5" value="${state.budget.alloc[c.key] || 0}" data-bg="${c.key}" aria-label="Tỷ trọng ${escapeHtml(c.label)}">
        <small class="mc-bg-pct">${state.budget.alloc[c.key] || 0}%</small>
      </div>`
    ).join("")}
    <p class="mc-bg-sum ${sumPct === 100 ? "is-ok" : "is-bad"}">Tổng phân bổ: ${sumPct}% ${sumPct === 100 ? "✅ cân đối" : sumPct > 100 ? "— vượt ngân sách!" : "— còn thiếu " + (100 - sumPct) + "%"}</p>
    <div class="mc-tpl-actions"><button type="button" class="mc-btn mc-btn-primary" id="bgSave">💾 Lưu phân bổ</button></div>
  </div>`;

  const refresh = () => {
    const t = Number(state.budget.total) || 0;
    body.querySelectorAll("[data-bg]").forEach((r) => {
      const row = r.closest(".mc-bg-row");
      row.querySelector(".mc-bg-amt").textContent = fmtVnd((t * Number(r.value)) / 100);
      row.querySelector(".mc-bg-pct").textContent = `${r.value}%`;
    });
    const sumPct = BUDGET_CHANNELS.reduce((s, c) => s + (Number(state.budget.alloc[c.key]) || 0), 0);
    const sum = body.querySelector(".mc-bg-sum");
    sum.className = `mc-bg-sum ${sumPct === 100 ? "is-ok" : "is-bad"}`;
    sum.textContent = `Tổng phân bổ: ${sumPct}% ${sumPct === 100 ? "✅ cân đối" : sumPct > 100 ? "— vượt ngân sách!" : "— còn thiếu " + (100 - sumPct) + "%"}`;
  };

  document.getElementById("bgTotal").addEventListener("input", (e) => {
    state.budget.total = Number(e.target.value) || 0;
    refresh();
  });
  body.querySelectorAll("[data-bg]").forEach((r) =>
    r.addEventListener("input", () => {
      state.budget.alloc[r.dataset.bg] = Number(r.value);
      refresh();
    })
  );
  document.getElementById("bgSave").addEventListener("click", () => {
    save(LS.budget, state.budget);
    showToast("Đã lưu phân bổ ngân sách.", "success");
  });
}

/* ---------- Checklist ---------- */
function renderChecklist(body) {
  const done = Object.values(state.checks).filter(Boolean).length;
  const all = CHECKLIST.reduce((s, g) => s + g.items.length, 0);
  const pct = Math.round((done / all) * 100);
  body.innerHTML = `<div class="mc-tpl-card mc-card">
    <h2 class="mc-quiz-title">✅ Checklist ra mắt chiến dịch</h2>
    <div class="mc-quiz-bar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="Tiến độ checklist">
      <span style="width:${pct}%"></span>
    </div>
    <p class="mc-quiz-sub">Hoàn thành ${done}/${all} việc (${pct}%) — tiến trình tự lưu trên trình duyệt.</p>
    ${CHECKLIST.map(
      (g) => `<h3 class="mc-quiz-h3">${escapeHtml(g.group)}</h3>
        ${g.items
          .map(
            ([key, label]) => `<label class="mc-ck-item">
              <input type="checkbox" data-ck="${key}" ${state.checks[key] ? "checked" : ""}>
              <span class="${state.checks[key] ? "is-done" : ""}">${escapeHtml(label)}</span>
            </label>`
          )
          .join("")}`
    ).join("")}
    <div class="mc-tpl-actions"><button type="button" class="mc-btn mc-btn-outline" id="ckReset">↺ Đặt lại tất cả</button></div>
  </div>`;

  body.querySelectorAll("[data-ck]").forEach((cb) =>
    cb.addEventListener("change", () => {
      state.checks[cb.dataset.ck] = cb.checked;
      save(LS.checklist, state.checks);
      renderChecklist(body);
    })
  );
  document.getElementById("ckReset").addEventListener("click", () => {
    state.checks = {};
    save(LS.checklist, state.checks);
    renderChecklist(body);
  });
}

renderShell();
