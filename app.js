// 四六级长篇阅读 10 分钟实况通关训练台 - 核心交互逻辑
(function () {
  const STORAGE_CUSTOM_KEY = "cet_long_reading_custom_passages_v1";
  const STORAGE_HISTORY_KEY = "cet_long_reading_history_v1";
  const TOTAL_LIMIT_SECONDS = 600; // 10分钟实况标准

  // 应用状态
  const state = {
    passages: [],
    currentIndex: 0,
    mode: "guided", // "guided" | "timed"
    guidedStep: 1,
    showRecommended: false,
    radarEnabled: true,
    answers: {}, // { [questionId]: "A" }
    markedWords: {}, // { [questionId]: Set<string> }
    usedParagraphs: new Set(),
    submitted: false,
    focusedEvidence: null, // { letter: string, sentence: string }
    timerSeconds: TOTAL_LIMIT_SECONDS,
    timerRunning: false,
    timerInterval: null,
  };

  // DOM 引用
  const els = {
    passageSelect: document.getElementById("passageSelect"),
    modeBtns: document.querySelectorAll(".mode-btn"),
    timerBox: document.getElementById("timerBox"),
    timerPhaseLabel: document.getElementById("timerPhaseLabel"),
    timerDisplay: document.getElementById("timerDisplay"),
    timerToggleBtn: document.getElementById("timerToggleBtn"),
    timerResetBtn: document.getElementById("timerResetBtn"),
    toggleGuideBtn: document.getElementById("toggleGuideBtn"),
    closeGuideBtn: document.getElementById("closeGuideBtn"),
    guideDrawer: document.getElementById("guideDrawer"),
    guideCards: document.getElementById("guideCards"),
    guidedBanner: document.getElementById("guidedBanner"),
    stepPills: document.querySelectorAll(".step-pill"),
    guidedTipText: document.getElementById("guidedTipText"),
    radarToggle: document.getElementById("radarToggle"),
    autoHintBtn: document.getElementById("autoHintBtn"),
    resultBanner: document.getElementById("resultBanner"),
    scoreValue: document.getElementById("scoreValue"),
    accuracyValue: document.getElementById("accuracyValue"),
    elapsedValue: document.getElementById("elapsedValue"),
    avgTimeValue: document.getElementById("avgTimeValue"),
    resultVerdict: document.getElementById("resultVerdict"),
    retryBtn: document.getElementById("retryBtn"),
    submitBtn: document.getElementById("submitBtn"),
    passageCategory: document.getElementById("passageCategory"),
    passageTitle: document.getElementById("passageTitle"),
    passageContainer: document.getElementById("passageContainer"),
    radarHitSummary: document.getElementById("radarHitSummary"),
    clearMarksBtn: document.getElementById("clearMarksBtn"),
    questionsContainer: document.getElementById("questionsContainer"),
    progressText: document.getElementById("progressText"),
    clearUserKeywordsBtn: document.getElementById("clearUserKeywordsBtn"),
    openImportBtn: document.getElementById("openImportBtn"),
    importModal: document.getElementById("importModal"),
    closeImportBtn: document.getElementById("closeImportBtn"),
    importTitle: document.getElementById("importTitle"),
    importPassage: document.getElementById("importPassage"),
    importQuestions: document.getElementById("importQuestions"),
    importError: document.getElementById("importError"),
    fillDemoImportBtn: document.getElementById("fillDemoImportBtn"),
    confirmImportBtn: document.getElementById("confirmImportBtn"),
  };

  // 工具函数：HTML 转义
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // 工具函数：正则转义
  function escapeRegExp(str) {
    return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  }

  // 工具函数：格式化 MM:SS
  function formatTime(sec) {
    const safe = Math.max(0, Math.floor(sec));
    const m = String(Math.floor(safe / 60)).padStart(2, "0");
    const s = String(safe % 60).padStart(2, "0");
    return `${m}:${s}`;
  }

  // 读取自定义题库
  function loadCustomPassages() {
    try {
      const raw = localStorage.getItem(STORAGE_CUSTOM_KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveCustomPassage(passage) {
    const existing = loadCustomPassages();
    existing.unshift(passage);
    localStorage.setItem(STORAGE_CUSTOM_KEY, JSON.stringify(existing.slice(0, 10)));
  }

  function currentPassage() {
    return state.passages[state.currentIndex];
  }

  // 初始化视频技巧卡片
  function renderGuideCards() {
    const items = window.VIDEO_METHODOLOGY || [];
    els.guideCards.innerHTML = items
      .map(
        (item) => `
      <article class="guide-card">
        <div class="guide-card-head">
          <span class="guide-num">${item.step}</span>
          <h3>${escapeHtml(item.title)}</h3>
        </div>
        <p>${escapeHtml(item.desc)}</p>
      </article>
    `
      )
      .join("");
  }

  // 渲染篇目下拉框
  function renderPassageOptions() {
    els.passageSelect.innerHTML = state.passages
      .map(
        (p, idx) =>
          `<option value="${idx}" ${idx === state.currentIndex ? "selected" : ""}>${idx + 1}. ${escapeHtml(p.title)}</option>`
      )
      .join("");
  }

  // 汇总当前用户标记的定位词（去重且长度>=2）
  function getActiveUserKeywords() {
    const words = new Set();
    Object.values(state.markedWords).forEach((set) => {
      set.forEach((w) => {
        if (w.length >= 2) words.add(w);
      });
    });
    return Array.from(words);
  }

  // 在段落中安全高亮定位词与证据句
  function buildHighlightedParagraphHtml(para) {
    let text = para.text;
    const isEvidenceTarget =
      state.focusedEvidence &&
      state.focusedEvidence.letter === para.letter &&
      state.focusedEvidence.sentence;

    // 优先处理证据句高亮（交卷定位原文）
    if (isEvidenceTarget) {
      const target = state.focusedEvidence.sentence;
      const idx = text.indexOf(target);
      if (idx !== -1) {
        const before = escapeHtml(text.slice(0, idx));
        const mid = escapeHtml(target);
        const after = escapeHtml(text.slice(idx + target.length));
        return `${before}<mark class="evidence-hit">${mid}</mark>${after}`;
      }
    }

    // 未开启雷达或无划词时直接转义返回
    const kws = state.radarEnabled ? getActiveUserKeywords() : [];
    if (kws.length === 0) {
      return escapeHtml(text);
    }

    // 使用词边界正则匹配并高亮
    const pattern = kws
      .sort((a, b) => b.length - a.length)
      .map((w) => escapeRegExp(w))
      .join("|");
    const regex = new RegExp(`\\b(${pattern})\\b`, "gi");

    let result = "";
    let lastIndex = 0;
    let match;
    while ((match = regex.exec(text)) !== null) {
      result += escapeHtml(text.slice(lastIndex, match.index));
      result += `<mark class="kw-hit">${escapeHtml(match[0])}</mark>`;
      lastIndex = regex.lastIndex;
    }
    result += escapeHtml(text.slice(lastIndex));
    return result;
  }

  // 统计每段被用户划词命中的次数
  function countParaHits(text, keywords) {
    if (!keywords.length) return 0;
    let count = 0;
    for (const kw of keywords) {
      const re = new RegExp(`\\b${escapeRegExp(kw)}\\b`, "i");
      if (re.test(text)) count++;
    }
    return count;
  }

  // 渲染左侧原文
  function renderPassage() {
    const p = currentPassage();
    els.passageCategory.textContent = p.category || "长篇阅读";
    els.passageTitle.textContent = p.title;

    // 统计每段已分配的题号
    const assignedMap = {};
    Object.entries(state.answers).forEach(([qId, letter]) => {
      if (!letter) return;
      if (!assignedMap[letter]) assignedMap[letter] = [];
      assignedMap[letter].push(qId);
    });

    const activeKws = state.radarEnabled ? getActiveUserKeywords() : [];
    let hitParaCount = 0;

    els.passageContainer.innerHTML = p.paragraphs
      .map((para) => {
        const hits = countParaHits(para.text, activeKws);
        if (hits > 0) hitParaCount++;
        const used = state.usedParagraphs.has(para.letter);
        const assigned = assignedMap[para.letter] || [];
        const isFlash = state.focusedEvidence && state.focusedEvidence.letter === para.letter;

        return `
        <article class="para-card ${used ? "para-used" : ""} ${isFlash ? "para-flash" : ""}" id="para-${para.letter}">
          <div class="para-head">
            <span class="para-letter">[${para.letter}]</span>
            <div class="para-meta">
              ${hits > 0 ? `<span class="para-hit-badge">命中 ${hits} 词</span>` : ""}
              ${assigned.length ? `<span class="para-assigned-badge">已选 Q${assigned.join(", Q")}</span>` : ""}
              <button type="button" class="para-mark-btn ${used ? "active" : ""}" data-letter="${para.letter}">
                ${used ? "已排除/已用 ✓" : "标记已用"}
              </button>
            </div>
          </div>
          <p class="para-text">${buildHighlightedParagraphHtml(para)}</p>
        </article>
      `;
      })
      .join("");

    if (!state.radarEnabled) {
      els.radarHitSummary.textContent = "雷达已关闭（考场实战态）";
    } else if (activeKws.length === 0) {
      els.radarHitSummary.textContent = "点击右侧题干单词即可扫读定位";
    } else {
      els.radarHitSummary.textContent = `已标 ${activeKws.length} 词 · 命中 ${hitParaCount} 段`;
    }
  }

  // 把题干拆分为可点击单词 Token
  function renderInteractiveStatement(q) {
    const markedSet = state.markedWords[q.id] || new Set();
    const recWords = new Set(
      (q.keywords || [])
        .flatMap((k) => k.split(/[\s/]+/))
        .map((w) => w.toLowerCase().replace(/[^a-z0-9-]/g, ""))
        .filter((w) => w.length >= 2)
    );

    const tokens = q.statement.split(/(\s+)/);
    return tokens
      .map((tok) => {
        if (/^\s+$/.test(tok)) return tok;
        const clean = tok.toLowerCase().replace(/^[^a-z0-9]+|[^a-z0-9]+$/gi, "");
        if (!clean) return escapeHtml(tok);

        const isMarked = markedSet.has(clean);
        const isRec = state.showRecommended && recWords.has(clean);
        return `<span class="q-word ${isMarked ? "marked" : ""} ${isRec ? "recommended" : ""}" data-qid="${q.id}" data-word="${escapeHtml(clean)}">${escapeHtml(tok)}</span>`;
      })
      .join("");
  }

  // 渲染右侧题目
  function renderQuestions() {
    const p = currentPassage();
    const letters = p.paragraphs.map((item) => item.letter);
    let answeredCount = 0;

    els.questionsContainer.innerHTML = p.questions
      .map((q) => {
        const userAns = state.answers[q.id] || "";
        if (userAns) answeredCount++;

        const isCorrect = state.submitted && userAns === q.answer;
        const cardClass = state.submitted ? (isCorrect ? "correct" : "wrong") : "";

        const optionsHtml = [
          `<option value="">-- 选段 --</option>`,
          ...letters.map(
            (l) => `<option value="${l}" ${userAns === l ? "selected" : ""}>[${l}] 段</option>`
          ),
        ].join("");

        const recChips =
          state.showRecommended || state.submitted
            ? (q.keywords || []).map((k) => `<span class="kw-chip">${escapeHtml(k)}</span>`).join("")
            : "";

        let reviewHtml = "";
        if (state.submitted) {
          const paraList = (q.paraphrases || [])
            .map(
              (item) =>
                `<li><strong>题干：</strong>${escapeHtml(item.question)} ⇄ <strong>原文：</strong>${escapeHtml(item.passage)}（${escapeHtml(item.note || "同义替换")}）</li>`
            )
            .join("");

          reviewHtml = `
          <div class="q-review">
            <div class="q-review-head">
              <span class="review-status ${isCorrect ? "ok" : "err"}">
                ${isCorrect ? "✓ 回答正确" : `✗ 你的答案：${userAns || "未作答"} ｜ 正确答案：[${q.answer}]`}
              </span>
              <button type="button" class="btn btn-sm btn-secondary locate-btn" data-qid="${q.id}">定位原文 [${q.answer}]</button>
            </div>
            ${paraList ? `<ul class="paraphrase-list">${paraList}</ul>` : ""}
            ${q.quickTip ? `<div class="quick-tip-box"><strong>视频秒杀解析：</strong>${escapeHtml(q.quickTip)}</div>` : ""}
          </div>
        `;
        }

        return `
        <article class="q-card ${cardClass}" id="q-${q.id}">
          <div class="q-top">
            <span class="q-num">第 ${q.id} 题</span>
            <div class="q-select-wrap">
              <select class="q-select" data-qid="${q.id}" ${state.submitted ? "disabled" : ""}>
                ${optionsHtml}
              </select>
            </div>
          </div>
          <div class="q-statement">${renderInteractiveStatement(q)}</div>
          ${recChips ? `<div class="q-hint-row"><span>推荐定位词：</span>${recChips}</div>` : ""}
          ${reviewHtml}
        </article>
      `;
      })
      .join("");

    els.progressText.textContent = `${answeredCount} / ${p.questions.length}`;
  }

  // 更新计时器与阶段提示
  function updateTimerUI() {
    els.timerDisplay.textContent = formatTime(state.timerSeconds);
    els.timerToggleBtn.textContent = state.timerRunning ? "⏸" : "▶";

    if (state.timerSeconds <= 120) {
      els.timerBox.classList.add("warning");
    } else {
      els.timerBox.classList.remove("warning");
    }

    if (state.mode === "timed") {
      const elapsed = TOTAL_LIMIT_SECONDS - state.timerSeconds;
      if (elapsed < 120) {
        els.timerPhaseLabel.textContent = "阶段1·圈词";
      } else if (elapsed < 450) {
        els.timerPhaseLabel.textContent = "阶段2·速配";
      } else {
        els.timerPhaseLabel.textContent = "阶段3·核验";
      }
    } else {
      els.timerPhaseLabel.textContent = "建议用时";
    }
  }

  function startTimer() {
    if (state.timerRunning) return;
    state.timerRunning = true;
    updateTimerUI();
    state.timerInterval = setInterval(() => {
      if (state.timerSeconds > 0) {
        state.timerSeconds--;
        updateTimerUI();
      } else {
        stopTimer();
        if (state.mode === "timed" && !state.submitted) {
          handleSubmit();
        }
      }
    }, 1000);
  }

  function stopTimer() {
    state.timerRunning = false;
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
    updateTimerUI();
  }

  function resetTimer() {
    stopTimer();
    state.timerSeconds = TOTAL_LIMIT_SECONDS;
    updateTimerUI();
  }

  // 切换模式
  function setMode(mode) {
    state.mode = mode;
    els.modeBtns.forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.mode === mode);
    });

    if (mode === "timed") {
      els.guidedBanner.classList.add("hidden");
      state.radarEnabled = false;
      state.showRecommended = false;
      els.radarToggle.checked = false;
      resetTimer();
      startTimer();
    } else {
      els.guidedBanner.classList.remove("hidden");
      state.radarEnabled = els.radarToggle.checked;
      stopTimer();
    }
    renderPassage();
    renderQuestions();
  }

  // 分步引导文案更新
  const STEP_TIPS = {
    1: "<strong>Step 1 圈定位词：</strong>先不看文章！依次点击右侧 10 道题干中的专有名词、数字、具体事物名，标为黄色定位词。",
    2: "<strong>Step 2 扫读速配：</strong>开启「定位词雷达」，带着黄色高亮快速扫读左侧段落（尤其留意带中文注释的句子），能秒选的先填上。",
    3: "<strong>Step 3 防坑核验：</strong>遇到一个词在两段出现时，对比程度词、否定词及“辅助 vs 唯一”等细节，排除干扰项。",
    4: "<strong>Step 4 交卷复盘：</strong>点击右上角「交卷批改」，逐题查看同义替换对照表与原文证据句高亮。",
  };

  function setGuidedStep(step) {
    state.guidedStep = step;
    els.stepPills.forEach((pill) => {
      pill.classList.toggle("active", Number(pill.dataset.step) === step);
    });
    els.guidedTipText.innerHTML = STEP_TIPS[step] || STEP_TIPS[1];
  }

  // 交卷批改
  function handleSubmit() {
    stopTimer();
    state.submitted = true;
    const p = currentPassage();
    let correct = 0;
    p.questions.forEach((q) => {
      if (state.answers[q.id] === q.answer) correct++;
    });

    const total = p.questions.length;
    const accuracy = total ? Math.round((correct / total) * 100) : 0;
    const usedSec = Math.max(1, TOTAL_LIMIT_SECONDS - state.timerSeconds);
    const avgSec = Math.round(usedSec / Math.max(1, total));

    els.scoreValue.textContent = `${correct} / ${total}`;
    els.accuracyValue.textContent = `${accuracy}%`;
    els.elapsedValue.textContent = formatTime(usedSec);
    els.avgTimeValue.textContent = `${avgSec}s`;
    els.resultVerdict.textContent =
      accuracy >= 80 ? "10分钟速通达标！" : accuracy >= 60 ? "稳步过线，建议复盘同义替换" : "建议再按视频口诀练一遍";

    els.resultBanner.classList.remove("hidden");
    els.submitBtn.disabled = true;

    // 持久化历史记录
    try {
      const history = JSON.parse(localStorage.getItem(STORAGE_HISTORY_KEY) || "[]");
      history.unshift({
        passageId: p.id,
        title: p.title,
        score: `${correct}/${total}`,
        accuracy,
        usedSec,
        at: new Date().toISOString(),
      });
      localStorage.setItem(STORAGE_HISTORY_KEY, JSON.stringify(history.slice(0, 30)));
    } catch {}

    setGuidedStep(4);
    renderPassage();
    renderQuestions();
  }

  // 重置当前篇目
  function resetCurrentPassage() {
    state.answers = {};
    state.markedWords = {};
    state.usedParagraphs = new Set();
    state.submitted = false;
    state.focusedEvidence = null;
    els.resultBanner.classList.add("hidden");
    els.submitBtn.disabled = false;
    resetTimer();
    if (state.mode === "timed") {
      startTimer();
    } else {
      setGuidedStep(1);
    }
    renderPassage();
    renderQuestions();
  }

  // 解析并导入自定义真题
  function handleConfirmImport() {
    const title = els.importTitle.value.trim() || "自定义长篇阅读真题";
    const rawPassage = els.importPassage.value.trim();
    const rawQuestions = els.importQuestions.value.trim();
    els.importError.classList.add("hidden");

    // 按 [A] / A) / A. 切分段落
    const paraRegex = /(?:^|\n)\s*(?:\[([A-Z])\]|([A-Z])[\.\)])\s*([\s\S]*?)(?=(?:\n\s*(?:\[[A-Z]\]|[A-Z][\.\)])\s)|$)/g;
    const paragraphs = [];
    let m;
    while ((m = paraRegex.exec(rawPassage)) !== null) {
      const letter = (m[1] || m[2]).toUpperCase();
      const text = m[3].replace(/\s+/g, " ").trim();
      if (text) paragraphs.push({ letter, text });
    }

    if (paragraphs.length < 2) {
      els.importError.textContent = "未能识别出足够段落，请确保每段以 [A] 或 A. 开头（至少 2 段）。";
      els.importError.classList.remove("hidden");
      return;
    }

    const lines = rawQuestions
      .split(/\n+/)
      .map((l) => l.trim())
      .filter(Boolean);
    const questions = [];
    lines.forEach((line, idx) => {
      const parts = line.split("|");
      if (parts.length >= 2) {
        const statement = parts[0].replace(/^\d+[\.\)]\s*/, "").trim();
        const answer = parts[1].trim().replace(/[^A-Z]/gi, "").toUpperCase();
        if (statement && answer) {
          questions.push({
            id: idx + 1,
            statement,
            answer,
            keywords: [],
            evidenceSentence: "",
            paraphrases: [],
            quickTip: "自定义导入题目：请结合定位词核对对应段落核心语义。",
          });
        }
      }
    });

    if (questions.length === 0) {
      els.importError.textContent = "未能识别出题目，请按「题干 | 答案字母」格式每行填写一题。";
      els.importError.classList.remove("hidden");
      return;
    }

    const newPassage = {
      id: `custom-${Date.now()}`,
      category: "自定义真题",
      title,
      paragraphs,
      questions,
    };

    saveCustomPassage(newPassage);
    state.passages.unshift(newPassage);
    state.currentIndex = 0;
    renderPassageOptions();
    els.importModal.classList.add("hidden");
    resetCurrentPassage();
  }

  // 绑定事件
  function bindEvents() {
    els.passageSelect.addEventListener("change", (e) => {
      state.currentIndex = Number(e.target.value) || 0;
      resetCurrentPassage();
    });

    els.modeBtns.forEach((btn) => {
      btn.addEventListener("click", () => setMode(btn.dataset.mode));
    });

    els.timerToggleBtn.addEventListener("click", () => {
      if (state.timerRunning) stopTimer();
      else startTimer();
    });

    els.timerResetBtn.addEventListener("click", resetTimer);

    els.toggleGuideBtn.addEventListener("click", () => {
      els.guideDrawer.classList.toggle("hidden");
    });

    els.closeGuideBtn.addEventListener("click", () => {
      els.guideDrawer.classList.add("hidden");
    });

    els.stepPills.forEach((pill) => {
      pill.addEventListener("click", () => setGuidedStep(Number(pill.dataset.step)));
    });

    els.radarToggle.addEventListener("change", (e) => {
      state.radarEnabled = e.target.checked;
      renderPassage();
    });

    els.autoHintBtn.addEventListener("click", () => {
      state.showRecommended = !state.showRecommended;
      els.autoHintBtn.textContent = state.showRecommended ? "隐藏推荐定位词" : "显示推荐定位词";
      renderQuestions();
    });

    els.submitBtn.addEventListener("click", handleSubmit);
    els.retryBtn.addEventListener("click", resetCurrentPassage);

    els.clearMarksBtn.addEventListener("click", () => {
      state.usedParagraphs.clear();
      renderPassage();
    });

    els.clearUserKeywordsBtn.addEventListener("click", () => {
      state.markedWords = {};
      renderPassage();
      renderQuestions();
    });

    // 原文区事件委托：标记段落已用
    els.passageContainer.addEventListener("click", (e) => {
      const btn = e.target.closest(".para-mark-btn");
      if (!btn) return;
      const letter = btn.dataset.letter;
      if (state.usedParagraphs.has(letter)) state.usedParagraphs.delete(letter);
      else state.usedParagraphs.add(letter);
      renderPassage();
    });

    // 题目区事件委托：划词、选段、定位原文
    els.questionsContainer.addEventListener("click", (e) => {
      const wordEl = e.target.closest(".q-word");
      if (wordEl) {
        const qid = Number(wordEl.dataset.qid);
        const word = wordEl.dataset.word;
        if (!state.markedWords[qid]) state.markedWords[qid] = new Set();
        if (state.markedWords[qid].has(word)) state.markedWords[qid].delete(word);
        else state.markedWords[qid].add(word);
        renderPassage();
        renderQuestions();
        return;
      }

      const locBtn = e.target.closest(".locate-btn");
      if (locBtn) {
        const qid = Number(locBtn.dataset.qid);
        const q = currentPassage().questions.find((item) => item.id === qid);
        if (!q) return;
        state.focusedEvidence = {
          letter: q.answer,
          sentence: q.evidenceSentence || "",
        };
        renderPassage();
        const paraEl = document.getElementById(`para-${q.answer}`);
        if (paraEl) {
          paraEl.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }
    });

    els.questionsContainer.addEventListener("change", (e) => {
      const sel = e.target.closest(".q-select");
      if (!sel) return;
      const qid = Number(sel.dataset.qid);
      if (sel.value) {
        state.answers[qid] = sel.value;
      } else {
        delete state.answers[qid];
      }
      renderPassage();
      // 更新进度计数
      const total = currentPassage().questions.length;
      const answered = Object.keys(state.answers).length;
      els.progressText.textContent = `${answered} / ${total}`;
    });

    // 导入弹窗
    els.openImportBtn.addEventListener("click", () => {
      els.importModal.classList.remove("hidden");
    });

    els.closeImportBtn.addEventListener("click", () => {
      els.importModal.classList.add("hidden");
    });

    els.fillDemoImportBtn.addEventListener("click", () => {
      els.importTitle.value = "示例：城市绿化与微气候调节";
      els.importPassage.value =
        "[A] Urban heat islands raise summer nighttime temperatures in dense city centers by up to 4 degrees Celsius.\n" +
        "[B] Planting street trees and converting concrete rooftops into green gardens can cool nearby buildings and reduce air-conditioning demand.";
      els.importQuestions.value =
        "1. Green roofs help lower indoor cooling energy needs in cities. | B\n" +
        "2. Dense downtown areas experience noticeably warmer nights in summer. | A";
    });

    els.confirmImportBtn.addEventListener("click", handleConfirmImport);
  }

  // 启动应用
  function init() {
    state.passages = [...loadCustomPassages(), ...(window.PASSAGES || [])];
    renderGuideCards();
    renderPassageOptions();
    bindEvents();
    updateTimerUI();
    setGuidedStep(1);
    renderPassage();
    renderQuestions();
  }

  init();
})();
