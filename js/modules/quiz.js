import { initLayout, escapeHtml, showToast } from "../main.js";
import { QUIZ_BANK, QUIZ_CATEGORIES } from "../../assets/data/quiz-bank.js";

const user = initLayout({ active: "quiz", requireAuth: true });

const host = document.getElementById("quizContent");
const BEST_KEY = "marcompass_quiz_best_v1";

const state = {
  cat: "all",
  count: 10,
  questions: [],
  idx: 0,
  picked: [],
  score: 0,
  answered: false
};

function shuffle(arr) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function catLabel(key) {
  return QUIZ_CATEGORIES.find((c) => c.key === key)?.label || key;
}

function bestScore() {
  try {
    return JSON.parse(localStorage.getItem(BEST_KEY) || "null");
  } catch {
    return null;
  }
}

function saveBest(score, total) {
  const prev = bestScore();
  if (!prev || score / total > prev.score / prev.total) {
    localStorage.setItem(BEST_KEY, JSON.stringify({ score, total, at: Date.now() }));
  }
}

/* ---------- Setup ---------- */
function renderSetup() {
  const best = bestScore();
  const chips = QUIZ_CATEGORIES.map(
    (c) => `<button type="button" class="mc-quiz-chip${c.key === state.cat ? " is-active" : ""}" data-cat="${c.key}">
      <span aria-hidden="true">${c.emoji}</span> ${escapeHtml(c.label)}
      <small>${c.key === "all" ? QUIZ_BANK.length : QUIZ_BANK.filter((q) => q.cat === c.key).length} câu</small>
    </button>`
  ).join("");

  const sizes = [5, 10, 20, "all"]
    .map(
      (n) => `<button type="button" class="mc-quiz-chip mc-quiz-size${n === state.count ? " is-active" : ""}" data-size="${n}">
        ${n === "all" ? "Toàn bộ" : `${n} câu`}
      </button>`
    )
    .join("");

  host.innerHTML = `<div class="mc-quiz-setup mc-card">
    <h2 class="mc-quiz-title">🎯 Chọn chủ đề luyện quiz</h2>
    <p class="mc-quiz-sub">Ngân hàng <strong>${QUIZ_BANK.length} câu hỏi</strong> về Marketing 4P, STP và hành trình khách hàng. Trả lời xong có giải thích ngay từng câu.</p>
    <div class="mc-quiz-chiprow">${chips}</div>
    <h3 class="mc-quiz-h3">Số câu mỗi lượt</h3>
    <div class="mc-quiz-chiprow">${sizes}</div>
    ${best ? `<p class="mc-quiz-best">🏆 Điểm tốt nhất của bạn: <strong>${best.score}/${best.total}</strong> (${Math.round((best.score / best.total) * 100)}%)</p>` : ""}
    <button type="button" class="mc-btn mc-btn-primary mc-quiz-start" id="quizStart">Bắt đầu làm quiz →</button>
  </div>`;

  host.querySelectorAll("[data-cat]").forEach((btn) =>
    btn.addEventListener("click", () => {
      state.cat = btn.dataset.cat;
      renderSetup();
    })
  );
  host.querySelectorAll("[data-size]").forEach((btn) =>
    btn.addEventListener("click", () => {
      const v = btn.dataset.size === "all" ? "all" : Number(btn.dataset.size);
      state.count = v;
      renderSetup();
    })
  );
  document.getElementById("quizStart").addEventListener("click", startQuiz);
}

function startQuiz() {
  const pool = QUIZ_BANK.filter((q) => state.cat === "all" || q.cat === state.cat);
  if (!pool.length) {
    showToast("Chủ đề này chưa có câu hỏi.", "warning");
    return;
  }
  const picked = shuffle(pool);
  state.questions = state.count === "all" ? picked : picked.slice(0, Math.min(state.count, picked.length));
  state.idx = 0;
  state.picked = [];
  state.score = 0;
  renderQuestion();
}

/* ---------- Question ---------- */
function renderQuestion() {
  const q = state.questions[state.idx];
  const total = state.questions.length;
  const pct = Math.round((state.idx / total) * 100);
  const catTag = q.cat === state.cat || state.cat === "all" ? catLabel(q.cat) : catLabel(q.cat);

  host.innerHTML = `<div class="mc-quiz-run mc-card">
    <div class="mc-quiz-top">
      <span class="mc-quiz-cat">${escapeHtml(catTag)}</span>
      <span class="mc-quiz-count">Câu ${state.idx + 1}/${total}</span>
      <span class="mc-quiz-score">Điểm: ${state.score}</span>
    </div>
    <div class="mc-quiz-bar" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="Tiến độ làm quiz">
      <span style="width:${pct}%"></span>
    </div>
    <h2 class="mc-quiz-question">${escapeHtml(q.q)}</h2>
    <div class="mc-quiz-options" id="quizOptions">
      ${q.options
        .map(
          (opt, i) => `<button type="button" class="mc-quiz-opt" data-opt="${i}">
            <span class="mc-quiz-opt-key">${"ABCD"[i]}</span>
            <span class="mc-quiz-opt-text">${escapeHtml(opt)}</span>
          </button>`
        )
        .join("")}
    </div>
    <div class="mc-quiz-exp" id="quizExp" hidden></div>
    <div class="mc-quiz-foot">
      <button type="button" class="mc-btn mc-btn-outline mc-btn-sm" id="quizQuit">Thoát</button>
      <button type="button" class="mc-btn mc-btn-primary" id="quizNext" hidden disabled>${
        state.idx === total - 1 ? "Xem kết quả →" : "Câu tiếp theo →"
      }</button>
    </div>
  </div>`;

  state.answered = false;
  const nextBtn = document.getElementById("quizNext");
  document.getElementById("quizQuit").addEventListener("click", () => renderSetup());

  host.querySelectorAll("[data-opt]").forEach((btn) =>
    btn.addEventListener("click", () => {
      if (state.answered) return;
      state.answered = true;
      const chosen = Number(btn.dataset.opt);
      const correct = chosen === q.a;
      if (correct) state.score += 1;
      state.picked.push({ q, chosen, correct });
      host.querySelectorAll("[data-opt]").forEach((b, i) => {
        b.disabled = true;
        if (i === q.a) b.classList.add("is-correct");
        else if (i === chosen) b.classList.add("is-wrong");
      });
      const exp = document.getElementById("quizExp");
      exp.hidden = false;
      exp.className = `mc-quiz-exp ${correct ? "is-ok" : "is-bad"}`;
      exp.innerHTML = `<strong>${correct ? "✅ Chính xác!" : `❌ Chưa đúng — đáp án: ${"ABCD"[q.a]}`}</strong> ${escapeHtml(q.exp)}`;
      document.querySelector(".mc-quiz-score").textContent = `Điểm: ${state.score}`;
      nextBtn.hidden = false;
      nextBtn.disabled = false;
    })
  );

  nextBtn.addEventListener("click", () => {
    if (state.idx < total - 1) {
      state.idx += 1;
      renderQuestion();
    } else {
      renderResult();
    }
  });
}

/* ---------- Result ---------- */
function gradeInfo(pct) {
  if (pct >= 90) return { emoji: "👑", text: "Xuất sắc — chuẩn giám đốc marketing tương lai!" };
  if (pct >= 75) return { emoji: "🌟", text: "Rất tốt — bạn đã nắm chắc kiến thức." };
  if (pct >= 50) return { emoji: "📈", text: "Khá — làm thêm vài lượt để lên tay nhé." };
  return { emoji: "🧭", text: "Cần luyện thêm — thử lại với chủ đề nhỏ hơn." };
}

function renderResult() {
  const total = state.questions.length;
  const pct = Math.round((state.score / total) * 100);
  const g = gradeInfo(pct);
  saveBest(state.score, total);
  const wrong = state.picked.filter((p) => !p.correct);

  host.innerHTML = `<div class="mc-quiz-result mc-card">
    <div class="mc-quiz-ring" style="--pct:${pct}">
      <span class="mc-quiz-ring-num">${pct}%</span>
    </div>
    <h2 class="mc-quiz-title">${g.emoji} ${state.score}/${total} câu đúng</h2>
    <p class="mc-quiz-sub">${escapeHtml(g.text)}</p>
    ${wrong.length
      ? `<details class="mc-quiz-review">
          <summary>Xem lại ${wrong.length} câu chưa đúng</summary>
          ${wrong
            .map(
              (w) => `<div class="mc-quiz-review-item">
                <strong>${escapeHtml(w.q.q)}</strong>
                <p>Bạn chọn: ${"ABCD"[w.chosen]}. ${escapeHtml(w.q.options[w.chosen])}</p>
                <p class="is-ok">Đáp án: ${"ABCD"[w.q.a]}. ${escapeHtml(w.q.options[w.q.a])} — ${escapeHtml(w.q.exp)}</p>
              </div>`
            )
            .join("")}
        </details>`
      : `<p class="mc-quiz-best">🎉 Không sai câu nào — quá đỉnh!</p>`}
    <div class="mc-quiz-foot mc-quiz-foot-center">
      <button type="button" class="mc-btn mc-btn-outline" id="quizAgain">🔁 Làm lại (trộn câu mới)</button>
      <button type="button" class="mc-btn mc-btn-primary" id="quizSetup">Đổi chủ đề</button>
    </div>
  </div>`;

  document.getElementById("quizAgain").addEventListener("click", startQuiz);
  document.getElementById("quizSetup").addEventListener("click", renderSetup);
}

renderSetup();
