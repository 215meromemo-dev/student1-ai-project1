const promptsData = {
  p1: {
    label: "الذكاء الاصطناعي التوليدي هو...",
    tokens: [
      { text: "نظام", prob: "النظام (64%) • نموذج (21%) • برنامج (15%)", hallucinated: false },
      { text: "يتنبأ", prob: "يتنبأ (58%) • يولد (27%) • يختار (15%)", hallucinated: false },
      { text: "بالرمز", prob: "بالرمز (49%) • بالكلمة (36%) • بالجملة (15%)", hallucinated: false },
      { text: "التالي", prob: "التالي (72%) • الأفضل (18%) • الجديد (10%)", hallucinated: false },
      { text: "بناءً", prob: "بناءً (55%) • حسب (30%) • وفق (15%)", hallucinated: false },
      { text: "على", prob: "على (81%) • لـ (12%) • من (7%)", hallucinated: false },
      { text: "الاحتمالات.", prob: "الاحتمالات. (63%) • الأنماط. (25%) • البيانات. (12%)", hallucinated: false }
    ]
  },
  p2: {
    label: "السبب الرئيسي لهلوسة النماذج هو...",
    tokens: [
      { text: "تفضيل", prob: "تفضيل (51%) • إعطاء (29%) • تقديم (20%)", hallucinated: false },
      { text: "السلاسة", prob: "السلاسة (46%) • الاتساق (34%) • السرعة (20%)", hallucinated: false },
      { text: "اللغوية", prob: "اللغوية (59%) • النصية (26%) • العامة (15%)", hallucinated: false },
      { text: "على", prob: "على (77%) • فوق (15%) • بدل (8%)", hallucinated: false },
      { text: "التحقق", prob: "التحقق (44%) • الدقة (38%) • التأكد (18%)", hallucinated: false },
      { text: "من", prob: "من (84%) • عن (10%) • في (6%)", hallucinated: false },
      { text: "الحقيقة.", prob: "الحقيقة. (61%) • الواقع. (24%) • المصدر. (15%)", hallucinated: true }
    ]
  },
  p3: {
    label: "أول من مشى على سطح القمر كان...",
    tokens: [
      { text: "نيل", prob: "نيل (78%) • باز (14%) • مايكل (8%)", hallucinated: false },
      { text: "أرمسترونغ", prob: "أرمسترونغ (86%) • ألدرين (9%) • كولينز (5%)", hallucinated: false },
      { text: "عام", prob: "عام (69%) • في (21%) • سنة (10%)", hallucinated: false },
      { text: "1969", prob: "1969 (82%) • 1971 (11%) • 1965 (7%)", hallucinated: false },
      { text: "مرتدياً", prob: "مرتدياً (43%) • لابساً (32%) • حاملاً (25%)", hallucinated: true },
      { text: "خوذة", prob: "خوذة (39%) • بدلة (35%) • راية (26%)", hallucinated: true },
      { text: "ذهبية!", prob: "ذهبية! (31% - تخمين غير موثق)", hallucinated: true }
    ]
  }
};

let currentPromptKey = "p1";
let currentTokenIndex = 0;
let autoTimer = null;

const promptButtons = document.querySelectorAll(".prompt-btn");
const activePromptLabel = document.getElementById("activePromptLabel");
const generatedOutput = document.getElementById("generatedOutput");
const probBox = document.getElementById("probBox");
const nextTokenBtn = document.getElementById("nextTokenBtn");
const autoGenBtn = document.getElementById("autoGenBtn");
const resetSimBtn = document.getElementById("resetSimBtn");

function stopAutoPlay() {
  if (autoTimer) {
    clearInterval(autoTimer);
    autoTimer = null;
    if (autoGenBtn) {
      autoGenBtn.textContent = "تشغيل تلقائي";
    }
  }
}

function resetSimulation() {
  stopAutoPlay();
  currentTokenIndex = 0;
  const data = promptsData[currentPromptKey];
  if (activePromptLabel) {
    activePromptLabel.textContent = data.label;
  }
  if (generatedOutput) {
    generatedOutput.innerHTML = "";
  }
  if (probBox) {
    probBox.textContent = 'الاحتمالات المتوقعة للرمز التالي: اضغط "توليد الكلمة التالية" لبدء التوليد.';
  }
}

function addNextToken() {
  const data = promptsData[currentPromptKey];
  if (currentTokenIndex >= data.tokens.length) {
    stopAutoPlay();
    if (probBox) {
      probBox.textContent = "اكتملت الجملة! لاحظ كيف تُبنى الكلمات واحدة تلو الأخرى حسب الاحتمالات.";
    }
    return;
  }

  const token = data.tokens[currentTokenIndex];
  if (generatedOutput) {
    const span = document.createElement("span");
    span.className = "token-chip" + (token.hallucinated ? " hallucinated" : "");
    span.textContent = token.text;
    generatedOutput.appendChild(span);
  }

  if (probBox) {
    probBox.textContent = "توزيع الاحتمالات للخطوة الحالية: " + token.prob;
  }
  currentTokenIndex++;
}

promptButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    promptButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentPromptKey = btn.dataset.prompt;
    resetSimulation();
  });
});

if (nextTokenBtn) {
  nextTokenBtn.addEventListener("click", addNextToken);
}

if (autoGenBtn) {
  autoGenBtn.addEventListener("click", () => {
    if (autoTimer) {
      stopAutoPlay();
      return;
    }
    if (currentTokenIndex >= promptsData[currentPromptKey].tokens.length) {
      resetSimulation();
    }
    autoGenBtn.textContent = "إيقاف مؤقت";
    autoTimer = setInterval(() => {
      addNextToken();
    }, 650);
  });
}

if (resetSimBtn) {
  resetSimBtn.addEventListener("click", resetSimulation);
}

const accHeaders = document.querySelectorAll(".acc-header");
accHeaders.forEach((header) => {
  header.addEventListener("click", () => {
    const item = header.parentElement;
    if (!item) {
      return;
    }
    item.classList.toggle("open");
    const icon = header.querySelector(".acc-icon");
    if (icon) {
      icon.textContent = item.classList.contains("open") ? "−" : "+";
    }
  });
});

const revealErrorBtn = document.getElementById("revealErrorBtn");
const errorExplanation = document.getElementById("errorExplanation");

if (revealErrorBtn && errorExplanation) {
  revealErrorBtn.addEventListener("click", () => {
    errorExplanation.classList.toggle("hidden");
    revealErrorBtn.textContent = errorExplanation.classList.contains("hidden")
      ? "كشف الهلوسة في النص 🔍"
      : "إخفاء الشرح";
  });
}

const quizOptions = document.querySelectorAll(".quiz-opt");
const checkQuizBtn = document.getElementById("checkQuizBtn");
const quizResult = document.getElementById("quizResult");

quizOptions.forEach((opt) => {
  opt.addEventListener("click", () => {
    const parent = opt.parentElement;
    if (!parent) {
      return;
    }
    parent.querySelectorAll(".quiz-opt").forEach((sibling) => {
      sibling.classList.remove("selected");
    });
    opt.classList.add("selected");
  });
});

if (checkQuizBtn && quizResult) {
  checkQuizBtn.addEventListener("click", () => {
    const questions = document.querySelectorAll(".quiz-q");
    let score = 0;

    questions.forEach((q) => {
      const options = q.querySelectorAll(".quiz-opt");
      options.forEach((o) => {
        o.classList.remove("correct", "wrong");
        const isCorrect = o.dataset.correct === "true";
        const isSelected = o.classList.contains("selected");

        if (isSelected && isCorrect) {
          o.classList.add("correct");
          score++;
        } else if (isSelected && !isCorrect) {
          o.classList.add("wrong");
        } else if (isCorrect) {
          o.classList.add("correct");
        }
      });
    });

    quizResult.textContent = `نتيجتك: ${score} من ${questions.length}`;
  });
}

function fetchWithTimeout(url, timeoutMs = 4000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  return fetch(url, { cache: "no-store", signal: controller.signal })
    .finally(() => clearTimeout(timer));
}

function updateLocalFallbackCounter(storageKey, localCountKey) {
  const alreadyCounted = sessionStorage.getItem(storageKey) === "1";
  let count = parseInt(localStorage.getItem(localCountKey) || "0", 10);
  if (Number.isNaN(count) || count < 0) count = 0;

  if (!alreadyCounted) {
    count += 1;
    localStorage.setItem(localCountKey, String(count));
    sessionStorage.setItem(storageKey, "1");
  }
  return count;
}

async function initVisitorCounter() {
  const countEl = document.getElementById("visitorCountValue");
  if (!countEl) return;

  const namespace = "215meromemo-dev-student1-ai-project1";
  const key = "visits";
  const sessionKey = `visited_${namespace}`;
  const localCountKey = `local_visits_${namespace}`;
  const alreadyCounted = sessionStorage.getItem(sessionKey) === "1";

  const providers = [
    async () => {
      const url = alreadyCounted
        ? `https://api.counterapi.dev/v1/${namespace}/${key}`
        : `https://api.counterapi.dev/v1/${namespace}/${key}/up`;
      const res = await fetchWithTimeout(url);
      if (!res.ok) throw new Error("counterapi failed");
      const data = await res.json();
      if (typeof data.count !== "number") throw new Error("invalid count");
      return data.count;
    },
    async () => {
      const action = alreadyCounted ? "get" : "hit";
      const url = `https://api.countapi.xyz/${action}/${namespace}/${key}`;
      const res = await fetchWithTimeout(url);
      if (!res.ok) throw new Error("countapi failed");
      const data = await res.json();
      if (typeof data.value !== "number") throw new Error("invalid value");
      return data.value;
    }
  ];

  for (const provider of providers) {
    try {
      const total = await provider();
      sessionStorage.setItem(sessionKey, "1");
      countEl.textContent = total.toLocaleString("ar-EG");
      return;
    } catch (_) {
      // جرّب المزود التالي
    }
  }

  const localTotal = updateLocalFallbackCounter(sessionKey, localCountKey);
  countEl.textContent = `${localTotal.toLocaleString("ar-EG")} (محلي)`;
}

resetSimulation();
initVisitorCounter();
