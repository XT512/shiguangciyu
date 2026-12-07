/* =====================================================================
   应用逻辑：状态 / 路由 / 渲染 / 交互
   ===================================================================== */
const STORE_KEY = "shiguangciyu_v1";
const DEFAULT_STATE = {
  member: "dcx",
  goal: 20,
  rate: 0.85,
  voiceMode: "examF",  // examF=听力腔·女声（默认） / examM=听力腔·男声 / member=成员音色
  words: {},      // word -> {right, wrong, seen}
  hearts: {},     // memberId -> 心动值
  letters: {},    // letter index -> 1
  streak: 0,
  lastDay: "",
  log: {},        // date -> {done, correct}
  totalAnswered: 0,
  totalCorrect: 0
};
let st = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (!raw) return JSON.parse(JSON.stringify(DEFAULT_STATE));
    const o = JSON.parse(raw);
    const merged = Object.assign(JSON.parse(JSON.stringify(DEFAULT_STATE)), o);
    if (merged.voiceMode !== "member" && merged.voiceMode !== "examM") merged.voiceMode = "examF";
    return merged;
  } catch (e) {
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }
}
function save() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(st)); } catch (e) {}
}
function pad(n) { return n < 10 ? "0" + n : "" + n; }
function dayKey(d) { d = d || new Date(); return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
function yesterdayKey() { const d = new Date(); d.setDate(d.getDate() - 1); return dayKey(d); }
function todayLog() { const k = dayKey(); if (!st.log[k]) st.log[k] = { done: 0, correct: 0 }; return st.log[k]; }
function member() { return MEMBERS.find(function (m) { return m.id === st.member; }) || MEMBERS[1]; }
function hearts() { return st.hearts[st.member] || 0; }
function isMastered(w) { const r = st.words[w.w]; return !!(r && r.right >= 2 && r.right > r.wrong); }
function dayOfYear() {
  const d = new Date();
  return Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 86400000);
}

/* =======================================================================
   4. 通用工具
   ======================================================================= */
function shuffle(a) {
  const arr = a.slice();
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = arr[i]; arr[i] = arr[j]; arr[j] = t;
  }
  return arr;
}
function esc(s) {
  return String(s).replace(/[&<>"]/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
  });
}
/* 两套朗读方案：
   examF/examM 四六级听力腔 —— 标准美音、匀速、平直语调，女声 / 男声两版
   member      成员音色   —— 每位伴读一套音高与节奏，换人就换声音 */
const EXAM_F = { gender: "f", pitch: 1.0, pace: 0.95, hints: ["Aria", "Jenny", "Emma", "Sonia", "Libby", "Hayley", "Heather", "Michelle", "Ana", "Samantha", "Zira", "Karen", "Moira", "Tessa"] };
const EXAM_M = { gender: "m", pitch: 1.0, pace: 0.95, hints: ["Guy", "Brian", "Ryan", "Christopher", "David", "Mark", "Andrew", "Eric", "Roger", "Thomas", "Alex", "Fred"] };
const EXAM_PROFILE = EXAM_F;
const VOICE_PROFILE = {
  mjq: { pitch: 0.90, pace: 0.94, hints: ["Guy", "David", "Christopher"] },
  dcx: { pitch: 0.84, pace: 1.00, hints: ["Christopher", "Andrew", "Guy"] },
  syx: { pitch: 1.12, pace: 0.98, hints: ["Eric", "Steffan", "Guy"] },
  lyw: { pitch: 1.05, pace: 1.05, hints: ["Brian", "Andrew", "Guy"] },
  zzy: { pitch: 0.96, pace: 0.90, hints: ["Roger", "Christopher", "Guy"] },
  yhx: { pitch: 1.00, pace: 1.07, hints: ["Steffan", "Roger", "Guy"] },
  hjl: { pitch: 1.08, pace: 1.00, hints: ["Ryan", "Eric", "Guy"] }
};
const MALE_KEYS = ["guy", "david", "mark", "christopher", "andrew", "brian", "eric", "roger", "steffan", "ryan", "thomas", "alex", "fred", "james", "jason", "tony"];
const FEMALE_KEYS = ["aria", "jenny", "emma", "sonia", "libby", "hayley", "heather", "michelle", "ana", "samantha", "zira", "karen", "moira", "tessa", "priya", "linda", "susan", "hazel", "catherine", "female", "woman", "女"];

function enVoices() {
  const vs = window.speechSynthesis.getVoices() || [];
  return vs.filter(function (v) { return /^en/i.test(v.lang); });
}
function pickVoice(profile) {
  const list = enVoices();
  if (!list.length) return null;
  const hints = profile.hints || [];
  for (let i = 0; i < hints.length; i++) {
    const k = hints[i].toLowerCase();
    for (let j = 0; j < list.length; j++) {
      if (list[j].name.toLowerCase().indexOf(k) !== -1) return list[j];
    }
  }
  const keys = profile.gender === "f" ? FEMALE_KEYS : profile.gender === "m" ? MALE_KEYS : [];
  const byGender = list.filter(function (v) {
    const n = v.name.toLowerCase();
    return keys.some(function (k) { return n.indexOf(k) !== -1; });
  });
  if (byGender.length) return byGender[0];
  const male = list.filter(function (v) {
    const n = v.name.toLowerCase();
    return MALE_KEYS.some(function (k) { return n.indexOf(k) !== -1; });
  });
  const pool = male.length ? male : list;
  const idx = Math.max(0, MEMBERS.findIndex(function (x) { return x.id === st.member; }));
  return pool[idx % pool.length];
}
function activeProfile() {
  if (st.voiceMode === "member") return VOICE_PROFILE[st.member] || EXAM_F;
  if (st.voiceMode === "examM") return EXAM_M;
  return EXAM_F;
}
function speak(text) {
  if (!("speechSynthesis" in window)) return;
  const p = activeProfile();
  const run = function () {
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      const v = pickVoice(p);
      u.lang = v ? v.lang : "en-US";
      u.rate = Math.min(1.4, Math.max(0.5, (st.rate || 0.85) * (p.pace || 1)));
      u.pitch = p.pitch || 1;
      if (v) u.voice = v;
      window.speechSynthesis.speak(u);
    } catch (e) {}
  };
  if (!enVoices().length) setTimeout(run, 400); else run();
}
if ("speechSynthesis" in window) {
  window.speechSynthesis.onvoiceschanged = function () { window.speechSynthesis.getVoices(); };
}

/* =======================================================================
   5. 路由
   ======================================================================= */
const VIEWS = ["home", "study", "library", "theater", "me"];
let currentView = "home";

function go(view, opts) {
  if (VIEWS.indexOf(view) === -1) view = "home";
  currentView = view;
  VIEWS.forEach(function (v) {
    const el = document.getElementById("view-" + v);
    if (el) el.classList.toggle("active", v === view);
  });
  document.querySelectorAll(".tab").forEach(function (t) {
    t.classList.toggle("on", t.dataset.view === view);
  });
  if (view === "home") renderHome();
  if (view === "library") renderLibrary();
  if (view === "theater") renderTheater();
  if (view === "me") renderMe();
  if (view === "study" && !opts) {
    if (!session.list.length || session.idx >= session.list.length) startSession(session.mode || "learn");
    else renderStudy();
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
  if (history.replaceState) history.replaceState(null, "", "#/" + view);
}

document.querySelectorAll(".tab").forEach(function (t) {
  t.addEventListener("click", function () {
    if (t.dataset.view === "study" && !session.list.length) startSession("learn");
    else go(t.dataset.view);
  });
});

/* =======================================================================
   6. 首页
   ======================================================================= */
function renderHome() {
  const m = member();
  document.documentElement.style.setProperty("--accent", m.ink);
  document.documentElement.style.setProperty("--accent-soft", m.tint);

  const now = new Date();
  const wd = ["星期日", "星期一", "星期二", "星期三", "星期四", "星期五", "星期六"][now.getDay()];
  document.getElementById("todayText").textContent = now.getFullYear() + "." + pad(now.getMonth() + 1) + "." + pad(now.getDate()) + " " + wd;
  document.getElementById("streakText").textContent = st.streak || 0;

  document.getElementById("heroEyebrow").textContent = "TODAY'S COMPANION · " + pad(now.getMonth() + 1) + "/" + pad(now.getDate());
  document.getElementById("heroName").textContent = m.name;
  document.getElementById("heroEn").textContent = m.en + " · YOUR DAILY COMPANION";
  document.getElementById("heroQuote").textContent = m.quote;
  document.getElementById("heroTags").innerHTML = m.tags.map(function (t) {
    return '<span class="tag">' + esc(t) + "</span>";
  }).join("");

  document.querySelectorAll("#heroPortrait img").forEach(function (img, i) {
    img.classList.toggle("active", MEMBERS[i].id === m.id);
  });

  const log = todayLog();
  const goal = st.goal;
  document.getElementById("planDone").textContent = log.done;
  document.getElementById("planGoal").textContent = goal;
  document.getElementById("planBar").style.width = Math.min(100, log.done / goal * 100) + "%";

  const wrongWords = WORDS.filter(function (w) { return st.words[w.w] && st.words[w.w].wrong > 0 && !isMastered(w); });
  document.getElementById("wrongCount").textContent = wrongWords.length;
  document.getElementById("planAcc").textContent = log.done ? Math.round(log.correct / log.done * 100) + "%" : "--";
  document.getElementById("planLeft").textContent = WORDS.length - WORDS.filter(isMastered).length;

  // 成员条
  document.getElementById("memberStrip").innerHTML = MEMBERS.map(function (x) {
    return '<button class="member' + (x.id === m.id ? " on" : "") + '" data-m="' + x.id + '">' +
      '<span class="avatar"><em class="av-ch">' + x.ch + '</em><img src="assets/members/' + x.id + '.jpg" alt="' + x.name + '"></span>' +
      '<span class="member-meta"><b>' + x.name + "</b><span>" + x.role + (x.id === m.id ? " · 心动 " + (st.hearts[x.id] || 0) : "") + "</span></span>" +
      "</button>";
  }).join("");
  document.querySelectorAll(".member").forEach(function (b) {
    b.addEventListener("click", function () {
      st.member = b.dataset.m; save(); renderHome(); renderStudyMemberLine();
    });
  });

  // 学习档案
  const seen = WORDS.filter(function (w) { return st.words[w.w] && st.words[w.w].seen > 0; }).length;
  const mastered = WORDS.filter(isMastered).length;
  document.getElementById("statLearned").textContent = seen;
  document.getElementById("statMastered").textContent = mastered;
  document.getElementById("statAcc").textContent = st.totalAnswered ? Math.round(st.totalCorrect / st.totalAnswered * 100) + "%" : "--";
  document.getElementById("statHeart").textContent = hearts();
}

document.getElementById("btnStart").addEventListener("click", function () { startSession("learn"); });
document.getElementById("btnReview").addEventListener("click", function () { startSession("review"); });
document.getElementById("btnJumpLib").addEventListener("click", function () { go("library"); });
document.getElementById("theaterEntry").addEventListener("click", function () { go("theater"); });

/* =======================================================================
   7. 背单词
   ======================================================================= */
let session = { list: [], idx: 0, correct: 0, cur: null, mode: "learn", answered: false };

function buildQueue(mode) {
  let pool;
  if (mode === "review") {
    pool = WORDS.filter(function (w) { return st.words[w.w] && st.words[w.w].wrong > 0 && !isMastered(w); });
    pool.sort(function (a, b) { return (st.words[b.w].wrong - st.words[a.w].wrong); });
  } else {
    pool = WORDS.filter(function (w) { return !isMastered(w); });
    const unseen = pool.filter(function (w) { return !st.words[w.w]; });
    const learning = pool.filter(function (w) { return st.words[w.w]; });
    pool = unseen.concat(learning);
  }
  return pool.slice(0, st.goal);
}

function startSession(mode) {
  const q = buildQueue(mode);
  session = { list: q, idx: 0, correct: 0, cur: null, mode: mode, answered: false };
  go("study", true);
  renderStudy();
}

function makeQuestion(w) {
  const pool = WORDS.filter(function (x) { return x.unit === w.unit && x.id !== w.id; }).map(function (x) { return x.m; });
  let others = shuffle(pool).slice(0, 3);
  while (others.length < 3) {
    const r = WORDS[Math.floor(Math.random() * WORDS.length)].m;
    if (others.indexOf(r) === -1 && r !== w.m) others.push(r);
  }
  const opts = shuffle([{ t: w.m, c: true }].concat(others.map(function (t) { return { t: t, c: false }; })));
  return { w: w, opts: opts, picked: null };
}

function renderStudy() {
  const card = document.getElementById("wordCard");
  const total = session.list.length;
  document.getElementById("studyMode").textContent = session.mode === "review" ? "REVIEW · 错词复习" : "DAILY PRACTICE · 今日学习";
  document.getElementById("studyTotal").textContent = total;
  renderStudyMemberLine();

  if (!total) {
    document.getElementById("studyIdx").textContent = "0";
    document.getElementById("studyUnitLabel").textContent = "四六级核心词";
    card.innerHTML = '<div class="empty"><p>这一轮没有可学的词</p><span>词库 120 个词你都掌握了，或者错词本已经清空。去「词库」随便翻翻，挑几个词读出声。</span></div>';
    return;
  }
  if (session.idx >= total) {
    document.getElementById("studyIdx").textContent = total;
    renderSummary();
    return;
  }

  const w = session.list[session.idx];
  if (!session.cur || session.cur.w.id !== w.id) session.cur = makeQuestion(w);
  const cur = session.cur;
  session.answered = false;
  document.getElementById("studyUnitLabel").textContent = UNIT_LEVEL[w.unit];

  const keys = ["A", "B", "C", "D"];
  const optsHTML = cur.opts.map(function (o, i) {
    return '<button class="opt" data-i="' + i + '"><span class="key">' + keys[i] + '</span><span class="txt">' + esc(o.t) + "</span></button>";
  }).join("");

  card.innerHTML =
    '<p class="word-unit">UNIT ' + pad(w.unit + 1) + " · " + UNIT_NAMES[w.unit] + "</p>" +
    '<h2 class="word-text">' + esc(w.w) + "</h2>" +
    '<div class="phon">' +
      '<button class="icon-btn" id="btnSpeak" title="朗读">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16.5 8.5a5 5 0 0 1 0 7"/></svg>' +
      "</button>" +
      "<span>/" + esc(w.phon) + "/</span>" +
    "</div>" +
    '<div class="options">' + optsHTML + "</div>" +
    '<div class="feedback" id="feedback"></div>' +
    '<div class="heart-row">' +
      '<div class="heart-left"><span>心动值</span><b id="heartNum">' + hearts() + "</b>" +
        '<span class="heart-bar"><i style="width:' + Math.min(100, (hearts() % 20) * 5) + '%"></i></span></div>' +
      '<button class="skip" id="btnSkip">跳过这个词 →</button>' +
    "</div>";

  document.getElementById("studyIdx").textContent = session.idx + 1;
  document.getElementById("btnSpeak").addEventListener("click", function () { speak(w.w); });
  document.getElementById("btnSkip").addEventListener("click", skipWord);
  document.querySelectorAll("#wordCard .opt").forEach(function (b) {
    b.addEventListener("click", function () { pick(parseInt(b.dataset.i, 10)); });
  });

  speak(w.w);
}

function renderStudyMemberLine() {
  const m = member();
  const line = document.getElementById("lineText");
  const av = document.getElementById("lineAvatar");
  if (line) line.innerHTML = "选一个你认为对的释义吧，<em>" + m.call + "</em>在这儿等你。";
  if (av) av.innerHTML = '<em class="av-ch">' + m.ch + '</em><img src="assets/members/' + m.id + '.jpg" alt="' + m.name + '">';
}

function skipWord() {
  if (!session.list.length || session.idx >= session.list.length) return;
  const w = session.list[session.idx];
  const rec = st.words[w.w] || { right: 0, wrong: 0, seen: 0 };
  rec.seen += 1; rec.wrong += 1;
  st.words[w.w] = rec;
  save();
  nextWord();
}

function pick(i) {
  if (session.answered || !session.cur || session.cur.picked !== null) return;
  session.answered = true;
  const cur = session.cur;
  const w = cur.w;
  cur.picked = i;
  const ok = cur.opts[i].c;

  document.querySelectorAll(".opt").forEach(function (b) {
    b.classList.add("locked");
    const idx = parseInt(b.dataset.i, 10);
    if (cur.opts[idx].c) b.classList.add("correct");
    if (idx === i && !ok) b.classList.add("wrong");
  });

  const rec = st.words[w.w] || { right: 0, wrong: 0, seen: 0 };
  rec.seen += 1;
  if (ok) rec.right += 1; else rec.wrong += 1;
  st.words[w.w] = rec;
  st.totalAnswered += 1;
  const log = todayLog();
  log.done += 1;

  if (st.lastDay !== dayKey()) {
    st.streak = st.lastDay === yesterdayKey() ? (st.streak || 0) + 1 : 1;
    st.lastDay = dayKey();
  }

  if (ok) {
    st.totalCorrect += 1;
    log.correct += 1;
    session.correct += 1;
    st.hearts[st.member] = hearts() + 1;
  }
  save();

  const fb = document.getElementById("feedback");
  if (fb) {
    fb.className = "feedback show";
    const head = ok
      ? "答对了 · 心动值 +1 · " + (isMastered(w) ? "这个词你已经掌握了" : "再遇到两次就记住了")
      : "正确答案是「" + w.m + "」别忘了它";
    fb.innerHTML = '<p class="fb-line">' + esc(head) + '</p><p class="fb-ex">' + esc(w.ex) + '</p><p class="fb-tr">' + esc(w.tr) + "</p>";
  }

  const hn = document.getElementById("heartNum");
  if (hn) hn.textContent = hearts();
  const hb = document.querySelector(".heart-bar i");
  if (hb) hb.style.width = Math.min(100, (hearts() % 20) * 5) + "%";
  document.getElementById("studyIdx").textContent = session.idx + 1;

  setTimeout(nextWord, ok ? 950 : 1700);
}

function nextWord() {
  session.idx += 1;
  session.cur = null;
  session.answered = false;
  renderStudy();
}

document.addEventListener("keydown", function (e) {
  if (currentView !== "study") return;
  if (["1", "2", "3", "4"].indexOf(e.key) !== -1) {
    const i = parseInt(e.key, 10) - 1;
    if (session.cur && session.cur.opts[i]) pick(i);
  }
  if (e.key === "Enter" && session.answered) nextWord();
});

function renderSummary() {
  const total = session.list.length;
  const rate = total ? Math.round(session.correct / total * 100) : 0;
  const m = member();
  let word = "今天的词，收进心里了。";
  if (rate >= 95) word = "全对。今天的你有点厉害。";
  else if (rate >= 80) word = "很稳，剩下的明天再收拾。";
  else if (rate >= 60) word = "错的那几个，才是明天真正要见的。";
  document.getElementById("wordCard").innerHTML =
    '<div class="summary">' +
      '<p class="sm-title">' + esc(m.call) + " · 今日完成</p>" +
      '<p class="sm-rate">' + rate + "%</p>" +
      '<p class="sm-sub">' + esc(word) + "</p>" +
      '<div class="sm-stats">' +
        "<div><b>" + total + "</b><span>本轮词数</span></div>" +
        "<div><b>" + session.correct + "</b><span>答对</span></div>" +
        "<div><b>" + hearts() + "</b><span>心动值</span></div>" +
      "</div>" +
      '<div class="sm-actions">' +
        '<button class="btn-solid" id="smAgain">再来一轮</button>' +
        '<button class="btn-ghost" id="smHome">回到首页</button>' +
      "</div>" +
    "</div>";
  document.getElementById("smAgain").addEventListener("click", function () { startSession(session.mode); });
  document.getElementById("smHome").addEventListener("click", function () { session.list = []; go("home"); });
  document.getElementById("studyIdx").textContent = total;
}

/* =======================================================================
   8. 词库
   ======================================================================= */
let libUnit = 0;

function renderLibrary() {
  document.getElementById("unitTabs").innerHTML = UNIT_NAMES.map(function (n, i) {
    return '<button class="unit-tab' + (i === libUnit ? " on" : "") + '" data-u="' + i + '">UNIT ' + pad(i + 1) + " · " + n + "</button>";
  }).join("");
  document.querySelectorAll(".unit-tab").forEach(function (b) {
    b.addEventListener("click", function () { libUnit = parseInt(b.dataset.u, 10); renderLibrary(); });
  });

  const list = WORDS.filter(function (w) { return w.unit === libUnit; });
  document.getElementById("libList").innerHTML = list.map(function (w) {
    const rec = st.words[w.w];
    let cls = "", txt = "新词";
    if (isMastered(w)) { cls = " mastered"; txt = "已掌握"; }
    else if (rec && rec.seen > 0) { cls = " learning"; txt = "学习中"; }
    return '<div class="lib-row" data-w="' + esc(w.w) + '">' +
      '<div class="lib-word"><b>' + esc(w.w) + '</b><span>/' + esc(w.phon) + "/</span></div>" +
      '<span class="lib-mean">' + esc(w.m) + "</span>" +
      '<span class="lib-state' + cls + '">' + txt + "</span>" +
      "</div>";
  }).join("");

  document.querySelectorAll(".lib-row").forEach(function (r) {
    r.addEventListener("click", function () { speak(r.dataset.w); });
  });
}

/* =======================================================================
   9. 心动剧场
   ======================================================================= */
let letterIdx = 0;
let letterPage = 0;

function renderTheater() {
  document.getElementById("letterList").innerHTML = MEMBERS.map(function (m, i) {
    return '<button class="letter-item' + (i === letterIdx ? " on" : "") + (st.letters[String(i)] ? " done" : "") + '" data-i="' + i + '">' +
      '<span class="li-av"><em class="av-ch">' + m.ch + '</em><img src="assets/members/' + m.id + '.jpg" alt="' + m.name + '"></span>' +
      '<span class="no">' + m.letter.no + "</span>" +
      '<span class="nm">' + esc(m.letter.title) + "</span>" +
      '<span class="rd"></span>' +
      "</button>";
  }).join("");
  document.querySelectorAll(".letter-item").forEach(function (b) {
    b.addEventListener("click", function () {
      letterIdx = parseInt(b.dataset.i, 10);
      letterPage = 0;
      renderTheater();
    });
  });
  renderLetter();
}

function renderLetter() {
  const m = MEMBERS[letterIdx];
  const L = m.letter;
  const imgs = document.querySelectorAll("#readerVisual .letter-img");
  imgs.forEach(function (img, i) { img.classList.toggle("active", i === letterIdx); });
  document.getElementById("readerNo").textContent = L.no + " · " + L.scene;
  document.getElementById("readerTitle").textContent = L.title;
  document.getElementById("readerMeta").textContent = "LETTER " + L.no + " · " + m.en;
  document.getElementById("readerText").textContent = L.pages[letterPage];
  document.getElementById("readerDots").innerHTML = L.pages.map(function (_, i) {
    return "<i" + (i === letterPage ? ' class="on"' : "") + "></i>";
  }).join("");

  const prev = document.getElementById("btnPrev");
  const next = document.getElementById("btnNext");
  prev.textContent = letterPage === 0 ? "上一封" : "上一页";
  next.textContent = letterPage === L.pages.length - 1 ? "下一封" : "下一页";

  if (!st.letters[String(letterIdx)]) {
    st.letters[String(letterIdx)] = 1;
    st.hearts[m.id] = (st.hearts[m.id] || 0) + 3;
    save();
  }
}

document.getElementById("btnPrev").addEventListener("click", function () {
  if (letterPage > 0) letterPage -= 1;
  else {
    letterIdx = (letterIdx + MEMBERS.length - 1) % MEMBERS.length;
    letterPage = MEMBERS[letterIdx].letter.pages.length - 1;
  }
  renderTheater();
});
document.getElementById("btnNext").addEventListener("click", function () {
  const pages = MEMBERS[letterIdx].letter.pages.length;
  if (letterPage < pages - 1) letterPage += 1;
  else {
    letterIdx = (letterIdx + 1) % MEMBERS.length;
    letterPage = 0;
  }
  renderTheater();
});

/* =======================================================================
   10. 我的
   ======================================================================= */
function renderMe() {
  const seen = WORDS.filter(function (w) { return st.words[w.w] && st.words[w.w].seen > 0; }).length;
  const mastered = WORDS.filter(isMastered).length;
  document.getElementById("meLearned").textContent = seen + " / " + WORDS.length;
  document.getElementById("meMastered").textContent = mastered + " / " + WORDS.length;
  document.getElementById("meAnswered").textContent = st.totalAnswered;
  document.getElementById("meAcc").textContent = st.totalAnswered ? Math.round(st.totalCorrect / st.totalAnswered * 100) + "%" : "--";
  document.getElementById("meStreak").textContent = (st.streak || 0) + " 天";
  document.getElementById("meHeart").textContent = hearts();
  document.getElementById("meLetters").textContent = Object.keys(st.letters).length + " / 7";

  document.querySelectorAll("#goalSeg button").forEach(function (b) {
    b.classList.toggle("on", parseInt(b.dataset.goal, 10) === st.goal);
    b.onclick = function () { st.goal = parseInt(b.dataset.goal, 10); save(); renderMe(); };
  });
  document.querySelectorAll("#rateSeg button").forEach(function (b) {
    b.classList.toggle("on", Math.abs(parseFloat(b.dataset.rate) - st.rate) < 0.01);
    b.onclick = function () { st.rate = parseFloat(b.dataset.rate); save(); renderMe(); };
  });
  document.querySelectorAll("#voiceSeg button").forEach(function (b) {
    b.classList.toggle("on", b.dataset.v === st.voiceMode);
    b.onclick = function () { st.voiceMode = b.dataset.v; save(); renderMe(); };
  });
  document.getElementById("memberSeg").innerHTML = MEMBERS.map(function (m) {
    return '<button data-m="' + m.id + '"' + (m.id === st.member ? ' class="on"' : "") + ">" + m.name + "</button>";
  }).join("");
  document.querySelectorAll("#memberSeg button").forEach(function (b) {
    b.onclick = function () { st.member = b.dataset.m; save(); renderMe(); };
  });
}

document.getElementById("btnReset").addEventListener("click", function () {
  if (!confirm("确定清空全部学习进度吗？单词记录、心动值、打卡都会归零。")) return;
  st = JSON.parse(JSON.stringify(DEFAULT_STATE));
  session.list = [];
  save();
  renderMe();
  renderHome();
});

/* =======================================================================
   11. 启动
   ======================================================================= */
(function init() {
  if (!st.member) st.member = MEMBERS[dayOfYear() % MEMBERS.length].id;
  const h = location.hash.replace("#/", "");
  go(VIEWS.indexOf(h) !== -1 ? h : "home");
  renderHome();
  if (currentView === "study" && !session.list.length) startSession("learn");
  window.addEventListener("resize", function () {});
})();
