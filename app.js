// The URL selects a view. Only submitted choices count, always in their own attempt.
"use strict";
const key = "duckexplains-28-v1";
const app = document.querySelector("#app");
const questions = lessons.flatMap(l => l.questions);
const topic = id => lessons[Math.floor((id - 1) / 5)];
const question = id => questions[id - 1];
const num = n => String(n).padStart(2, "0");
const percent = (n, total) => total ? Math.round(100 * n / total) + "%" : "—";
const grade = n => n >= 45 ? "Excellent" : n >= 40 ? "Very Good" : n >= 35 ? "Good" :
  n >= 30 ? "Developing" : "Needs More Practice";
const fresh = () => ({ first: {}, practice: null, resume: "", size: 0, focus: false, positions: {} });
let persistent = true;

function warn(message) {
  const box = document.querySelector("#notice");
  box.hidden = false;
  box.textContent = message;
}
function storageFailure() {
  persistent = false;
  warn("Browser storage is unavailable. Progress may be lost when you leave or refresh.");
}
function validAnswers(records) {
  return records && records.constructor === Object && Object.entries(records).every(([id, a]) =>
    question(id)?.id.toString() === id && Array.isArray(a.order) &&
    a.order.every(k=>typeof k === "string" && k.length===1) && a.order.slice().sort().join("") === "ABCD" && a.order.length === 4 &&
    typeof a.sent === "boolean" && (a.order.includes(a.pick) || (!a.sent && a.pick === null)));
}
function restore() {
  let raw;
  try { raw = localStorage.getItem(key); } catch { storageFailure(); }
  if (raw == null) return fresh();
  try {
    const s = JSON.parse(raw);
    const p = s.practice;
    if (validAnswers(s.first) && lessons.every(l => l.questions.every((q,i) => !s.first[q.id] || !i || s.first[q.id-1]?.sent)) && (p === null || (validAnswers(p.records) &&
        Array.isArray(p.ids) && p.ids.length && new Set(p.ids).size === p.ids.length &&
        p.ids.every((id,i) => question(id)?.id === id && s.first[id]?.sent &&
          (!p.records[id] || !i || p.records[p.ids[i-1]]?.sent)))) &&
        [-2, 0, 2, 4, 6, 8].includes(s.size) && typeof s.focus === "boolean" &&
        typeof s.resume === "string" && /^[a-z0-9-]*$/.test(s.resume) &&
        s.positions?.constructor === Object && Object.values(s.positions).every(Number.isFinite)) return s;
  } catch { /* A partial write or incompatible save should not prevent startup. */ }
  warn("Saved progress could not be read. A new challenge has started.");
  return fresh();
}
let state = restore();
function save() {
  if (!persistent) return;
  try { localStorage.setItem(key, JSON.stringify(state)); } catch { storageFailure(); }
}
function attempt(records, q) {
  if (!records[q.id]) {
    const order = Object.keys(q.options);
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    records[q.id] = { order, pick: null, sent: false };
  }
  return records[q.id];
}
function summary(list, records = state.first) {
  const sent = list.filter(q => records[q.id]?.sent);
  const wrong = sent.filter(q => records[q.id].pick !== q.correct);
  return { sent, wrong, correct: sent.length - wrong.length, done: sent.length === list.length };
}
const completed = () => lessons.filter(l => summary(l.questions).done).length;
const href = (route, label, cls = "") => `<a class="button ${cls}" href="#${route}">${label}</a>`;
const button = (action, label, cls = "") => `<button type="button" class="${cls}" data-action="${action}">${label}</button>`;
const stat = (value, label) => `<div><strong>${value}</strong><span>${label}</span></div>`;
const nav = () => `<nav class="topbar" aria-label="Challenge">${href("home","Home")}${href("topics","Explore topics")}${href("results","View results")}</nav>`;
const reset = label => button("reset", label, "danger");
const meter = (n,max,label) => `<progress value="${n}" max="${max}" aria-label="${label}"></progress>`;
const next = l => l.id < 10 ? href("lesson-" + (l.id + 1),"Next lesson") : href("results","View results");
function home() {
  const {sent, correct} = summary(questions);
  const prior = Array.from({length:27}, (_,i) =>
    `<a class="part-button" href="https://shrek696.github.io/DuckExplains${i ? "-" + (i + 1) : ""}/">Part ${i+1}</a>`);
  return `<header class="hero">
    <div class="hero-art">${Art.hero()}</div>
    <div class="hero-copy"><div class="eyebrow">Part 28</div>
      <h1>DuckExplains <span>Advanced</span></h1>
      <h2>Advanced IT Reading Challenge</h2>
      <p><strong>Read. Think. Understand.</strong></p>
      <p>10 advanced IT topics. 50 questions.<br>Discover how much you really understand.</p>
      <div class="actions">
        ${state.resume ? href(state.resume,"Continue learning","primary") : href("lesson-1","Start challenge","primary")}
        ${href("topics","Explore topics")}${href("results","View results")}
      </div>
    </div></header>
    <section class="progress" aria-label="Your progress">
      <div class="stats">${stat(completed()+" / 10","Lessons complete")}${stat(sent.length+" / 50","Answered")}
      ${stat(correct,"Correct")}${stat(percent(correct,sent.length),"Accuracy")}</div>
      ${meter(sent.length,50,"Challenge completion")}<p>${percent(sent.length,50)} complete</p>
    </section>
    <section id="topics"><h2>Explore topics</h2><div class="lessons">
      ${lessons.map(l => {
        const s = summary(l.questions);
        const status = s.done ? "Completed · " + s.correct + "/5 correct" :
          s.sent.length || state.positions[l.id] !== undefined || state.first[l.questions[0].id] ?
          "In progress · " + s.sent.length + "/5 answered" : "Not started";
        return `<a class="lesson" href="#lesson-${l.id}" style="--accent:${l.accent}">
          <div class="thumb" aria-hidden="true">${Art.thumb(l.id)}</div>
          <div><div class="eyebrow">${num(l.id)} · ${l.difficulty}</div><h3>${l.title}</h3>
          <div class="meta">${Math.ceil(l.words / 200)} min read · 5 questions</div>
          <div class="status">${status}</div></div></a>`;
      }).join("")}</div></section>
    <details class="other-parts"><summary>Previous DuckExplains</summary><nav aria-label="Earlier parts">${prior.join("")}</nav></details>
    <a class="button" href="https://shrek696.github.io/DuckExplains-29/">Part 29 — Ultimate IT Final Exam</a>
    <a class="button" href="https://shrek696.github.io/DuckExplains-30/">Part 30 — Final Explainer Lesson: Cybersecurity</a>
    <footer>${state.resume ? reset("Reset progress") : ""}<p>Free. No account. Learn at your own pace.</p></footer>`;
}

let reading = null;
let current = null;
function article(l, back) {
  const open = l.questions.find(q => !state.first[q.id]?.sent);
  const start = back ? href(back,"Return to question","primary") :
    open ? href("question-"+open.id,open === l.questions[0] ? "Start questions" : "Continue questions","primary") :
      href("score-"+l.id,"Lesson results","primary");
  return `<progress class="reading" max="1" value="0" aria-label="Reading progress"></progress>
    ${nav()}<section class="panel reader">
    <div class="eyebrow">Lesson ${num(l.id)} · ${l.difficulty} · ${l.words} words</div>
    <h1>${l.title}</h1>
    <div class="actions">
      ${button("smaller","A−")}${button("larger","A+")}
      ${button("focus",state.focus ? "Exit focus mode" : "Focus mode")}
      ${start}
    </div>
    <details class="jump"><summary>All lessons</summary><nav aria-label="Choose a lesson">
      ${lessons.map(t=>href("lesson-"+t.id,num(t.id)+" · "+t.title)).join("")}
    </nav></details>
    <figure id="demo"></figure>
    <article aria-label="${l.title}">${l.paragraphs.map((text,i)=>
      `<p id="p${i+1}"><sup>${i+1}</sup> ${text}</p>`).join("")}</article>
    <div class="actions">${start}${href("topics","Return to topics")}</div>
    <div class="actions">${l.id > 1 ? href("lesson-"+(l.id-1),"Previous lesson") : ""}${next(l)}</div>
    </section>`;
}
function readProgress() {
  if (!reading) return;
  const rect = document.querySelector("article").getBoundingClientRect();
  const bar = document.querySelector(".reading");
  bar.value = Math.max(0, Math.min(1, (innerHeight - rect.top) / rect.height));
  state.positions[reading] = scrollY;
}
function preferences() {
  document.body.classList.toggle("focus",state.focus);
  const focus = app.querySelector('[data-action="focus"]');
  focus.textContent = state.focus ? "Exit focus mode" : "Focus mode";
  focus.setAttribute("aria-pressed",state.focus);
  const small = app.querySelector('[data-action="smaller"]');
  const big = app.querySelector('[data-action="larger"]');
  small.setAttribute("aria-label","Decrease text size");
  big.setAttribute("aria-label","Increase text size");
  small.disabled = state.size === -2;
  big.disabled = state.size === 8;
  const size = Math.max(17, (innerWidth < 700 ? 18 : 19) + state.size);
  const article = app.querySelector("article");
  article.style.setProperty("--size",size+"px");
  article.style.fontSize = size+"px";
  readProgress();
}

function reasoning(q, a, practice) {
  const ok = a.pick === q.correct;
  const route = (practice ? "study-" : "read-")+q.id;
  return `<div class="feedback ${ok ? "correct" : "incorrect"}" tabindex="-1">
    <h2>${ok ? "✓ Correct! Well done." : "Take another look"}</h2>
    ${ok ? "" : `<p><strong>Your choice</strong> · ${q.options[a.pick]}</p><p>${q.why[a.pick]}</p>`}
    <p><strong>Correct answer</strong> · ${q.options[q.correct]}</p>
    <p>${q.explanation}</p><a href="#${route}-p${q.paragraph}">Read paragraph ${q.paragraph} in lesson ${num(topic(q.id).id)}</a>
    </div>`;
}
function quiz(q, practice) {
  const l = topic(q.id);
  const records = practice ? state.practice.records : state.first;
  const ids = practice ? state.practice.ids : l.questions.map(item=>item.id);
  const index = ids.indexOf(q.id);
  const a = attempt(records,q);
  current = {q, a, practice};
  const go = ids[index+1] ? href((practice ? "practice-" : "question-")+ids[index+1],"Next question","primary") :
    href(practice ? "practice-results" : "score-"+l.id,practice ? "Practice results" : "Lesson results","primary");
  return `${nav()}<section class="panel quiz">
    <div class="eyebrow">${practice ? "Practice · " : ""}${l.title} · Question ${index+1} of ${ids.length}</div>
    ${meter(ids.filter(id=>records[id]?.sent).length,ids.length,"Questions answered")}
    <h1>${q.prompt}</h1>
    <div class="options" role="group" aria-label="Choose one answer">
      ${a.order.map((id,i)=>{
        const selected = id === a.pick;
        const mark = a.sent ? id === q.correct ? "correct" : selected ? "incorrect" : "" : selected ? "selected" : "";
        return `<button type="button" class="option ${mark}" aria-pressed="${selected}" data-choice="${id}" ${a.sent ? "disabled" : ""}>
          <span class="letter">${"ABCD"[i]}</span><span>${q.options[id]}</span>
          ${mark === "correct" ? "<b>✓</b>" : mark === "incorrect" ? "<b>×</b>" : ""}</button>`;
      }).join("")}</div>
    ${a.sent ? reasoning(q,a,practice) : ""}
    <div class="actions">${a.sent ? go : `<button class="primary" data-action="submit" ${a.pick ? "" : "disabled"}>Submit answer</button>`}
      ${href((practice ? "study-" : "read-")+q.id,"Read passage")}
    </div></section>`;
}

function resultStats(s,total) {
  return `<div class="score">${s.correct} / ${total}</div><div class="stats">
    ${stat(percent(s.correct,s.sent.length),"Accuracy")}${stat(s.correct,"Correct")}${stat(s.wrong.length,"Incorrect")}
    ${stat(s.sent.length+" / "+total,"Answered")}</div>`;
}
function lessonScore(l) {
  const s = summary(l.questions);
  return `${nav()}<section class="panel results"><div class="eyebrow">Lesson ${num(l.id)} · First attempt</div>
    <h1>${l.title}</h1>${resultStats(s,5)}
    <div class="actions">${completed() === 10 ? href("results","Final results","primary") : ""}
    ${l.id < 10 || completed() < 10 ? next(l) : ""}${href("review-"+l.id,"Review answers")}
    ${button("retry-"+l.id,"Retry lesson")}</div>
    <p>Retries are practice. Your first score stays the same.</p></section>`;
}
function report() {
  const s = summary(questions);
  const scores = lessons.map(l=>summary(l.questions));
  const top = Math.max(...scores.map(t=>t.correct));
  const names = predicate => lessons.filter((_,i)=>predicate(scores[i])).map(l=>l.title).join(" · ");
  const open = lessons.find((_,i)=>!scores[i].done);
  return `${nav()}<section class="panel results"><div class="eyebrow">First attempt · ${completed()} / 10 lessons complete</div>
    <h1>${s.done ? "Final results" : "Your progress"}</h1>
    ${resultStats(s,50)}
    ${s.done ? `<h2>${grade(s.correct)}</h2>
      <p>This learning indicator is for personal practice. It carries no university credit or professional certification.</p>
      <h2>Strongest topics</h2><p>${top ? scores.every(t=>t.correct===top) ? "All topics tied at "+top+" out of 5." : names(t=>t.correct===top) : "No correct answers yet."}</p>
      <h2>Topics to improve</h2><p>${s.wrong.length === 0 ? "Every answer was correct." : scores.every(t=>t.correct<5) ? "Review the missed questions in each topic below." : names(t=>t.correct<5)}</p>` :
      `<p>Complete all 50 questions to see your performance level.</p>
      ${href("lesson-"+open.id,"Continue challenge","primary")}`}
    <div class="actions">
      ${s.sent.length ? href("review","Review all answers") : ""}
      ${s.wrong.length ? href("incorrect","Review incorrect answers")+button("mistakes","Retry incorrect questions") : ""}
      ${state.practice ? href("practice-results","Practice results") : ""}
    </div>
    <h2>Results by topic</h2><div class="breakdown">
    ${lessons.map((l,i)=>`<a class="row" style="--accent:${l.accent}" href="#${scores[i].done ? "score" : "lesson"}-${l.id}">
      <span>${num(l.id)} · ${l.title}</span><strong>${scores[i].done ? scores[i].correct+" / 5 correct" : scores[i].sent.length+" / 5 answered"}</strong></a>`).join("")}
    </div><div class="actions">${reset(s.done ? "Restart complete challenge" : "Reset progress")}</div></section>`;
}
function practiceResults() {
  const p = state.practice;
  const s = summary(p.ids.map(question),p.records);
  const nextId = p.ids.find(id=>!p.records[id]?.sent);
  return `${nav()}<section class="panel results">
    <div class="eyebrow">Separate from your first attempt</div><h1>Practice results</h1>
    ${resultStats(s,p.ids.length)}<div class="actions">
      ${nextId ? href("practice-"+nextId,"Continue practice","primary") : ""}
      ${s.sent.length ? href("practice-review","Review practice answers") : ""}
      ${s.wrong.length ? button("again","Retry incorrect questions") : ""}
      ${href("results","First attempt")}</div></section>`;
}
function review(l, wrong, practice) {
  const records = practice ? state.practice.records : state.first;
  const list = practice ? state.practice.ids.map(question) : l ? l.questions : questions;
  const s = summary(list,records);
  const back = practice ? "practice-results" : l ? "score-"+l.id : "results";
  return `${nav()}<section class="panel"><div class="eyebrow">${practice ? "Practice" : l?.title || "First attempt"}</div>
    <h1>${wrong ? "Review incorrect answers" : "Review answers"}</h1>
    ${(wrong ? s.wrong : s.sent).map(q=>`<details class="review">
      <summary>${records[q.id].pick === q.correct ? "✓ Correct" : "× Incorrect"} · ${q.id}. ${q.prompt}</summary>
      ${reasoning(q,records[q.id],practice)}</details>`).join("") || "<p>No answers to review yet.</p>"}
    <div class="actions">${href(back,"Back to results")}${wrong && s.wrong.length ? button("mistakes","Retry incorrect questions") : ""}</div></section>`;
}

function render(target = "") {
  clearTimeout(timer);
  timer = null;
  const route = location.hash.slice(1);
  const [, view, number, paragraph] = /^([a-z]+)(?:-(\d{1,2}))?(?:-p(\d))?$/.exec(route) || [];
  const id = Number(number);
  const practice = view === "practice" || view === "study";
  const q = question(id);
  let l = lessons[id-1];
  let html, position = 0;
  current = reading = null;
  document.body.classList.remove("focus");
  if (route === "results") html = report();
  else if (route === "practice-results" && state.practice) html = practiceResults();
  else if (route === "practice-review" && state.practice) html = review(null,false,true);
  else if (route === "incorrect" || route === "review") html = review(null,route === "incorrect",false);
  else if (view === "review" && l) html = review(l,false,false);
  else if (view === "score" && l && summary(l.questions).done) html = lessonScore(l);
  else if ((view === "lesson" && l) || (["read","study"].includes(view) && q &&
      (practice ? state.practice?.records[id] : state.first[id]))) {
    const back = view === "lesson" ? "" : (practice ? "practice-" : "question-")+id;
    if (back) l = topic(id);
    reading = l.id;
    position = state.positions[l.id] || 0;
    html = article(l,back);
    if (paragraph) target = "#p"+paragraph;
  } else if (q && ((view === "question" && topic(id).questions.every(t=>t.id>=id || state.first[t.id]?.sent)) ||
      (view === "practice" && state.practice?.ids.includes(id) &&
       state.practice.ids.slice(0,state.practice.ids.indexOf(id)).every(i=>state.practice.records[i]?.sent)))) {
    l = topic(id);
    html = quiz(q,practice);
  } else {
    html = home();
    if (route === "topics") target = "#topics h2";
  }
  if (reading || current || (view === "score" && l && summary(l.questions).done) || (route === "practice-results" && state.practice)) {
    state.resume = route;
  }
  app.style.setProperty("--accent", (reading || current || view === "score" || view === "review") && l ? l.accent : "#FFD43B");
  app.innerHTML = html;
  // Include links in the keyboard sequence on browsers that skip them by default.
  for (const link of app.querySelectorAll('a[href]')) link.tabIndex = 0;
  if (reading) {
    Art.mount(document.querySelector("#demo"),reading);
    preferences();
  }
  const title = app.querySelector("h1");
  document.title = title.textContent + " · DuckExplains 28";
  const focus = (target && app.querySelector(target)) || title;
  focus.tabIndex = -1;
  focus.focus({preventScroll:true});
  const place = () => {
    window.scrollTo(0,position);
    if (target) focus.scrollIntoView({block:target === ".feedback" ? "nearest" : "start"});
  };
  place();
  // Recheck the position after local fonts replace the browser's fallback metrics.
  if (reading && (position || target)) {
    const initialY = scrollY;
    document.fonts.ready.then(() => {
      if (focus.isConnected && document.activeElement === focus && Math.abs(scrollY - initialY) < 80) {
        place();
        readProgress();
      }
    });
  }
  readProgress();
  save();
}

function go(route) {
  if (location.hash === "#"+route) render();
  else location.hash = route;
}
function startPractice(list) {
  if (!list.length) return;
  const p = state.practice;
  if (p && p.ids.some(id=>!p.records[id]?.sent) && !confirm("Replace the current practice session? Your first score will stay the same.")) return;
  state.practice = {ids:list.map(q=>q.id),records:{}};
  save();
  go("practice-"+list[0].id);
}

app.addEventListener("click", event => {
  const el = event.target.closest("button");
  if (!el || el.disabled || !app.contains(el)) return;
  const action = el.dataset.action;
  if (current && !current.a.sent) {
    if (el.dataset.choice) {
      current.a.pick = el.dataset.choice;
      for (const option of app.querySelectorAll(".option")) {
        option.classList.toggle("selected", option === el);
        option.setAttribute("aria-pressed",option === el);
      }
      app.querySelector('[data-action="submit"]').disabled = false;
      save();
    } else if (action === "submit" && current.a.pick) {
      current.a.sent = true;
      render(".feedback");
    }
  }
  if (reading && ["smaller","larger","focus"].includes(action)) {
    if (action === "focus") state.focus = !state.focus;
    else state.size += action === "larger" ? 2 : -2;
    preferences();
    save();
  }
  if (action === "reset" && confirm("Delete all DuckExplains-28 scores, practice and reading preferences?")) {
    state = fresh();
    reading = current = null;
    if (persistent) {
      try { localStorage.removeItem(key); document.querySelector("#notice").hidden = true; }
      catch { storageFailure(); }
    }
    go("home");
  }
  if (action?.startsWith("retry-")) startPractice(lessons[Number(action.slice(6))-1].questions);
  if (action === "mistakes") startPractice(summary(questions).wrong);
  if (action === "again") startPractice(summary(state.practice.ids.map(question),state.practice.records).wrong);
});

let timer;
function flushReading() {
  if (!timer) return;
  clearTimeout(timer);
  timer = null;
  save();
}
history.scrollRestoration = "manual";
window.addEventListener("hashchange",()=>render());
window.addEventListener("scroll",()=>{
  if (!reading) return;
  readProgress();
  clearTimeout(timer);
  timer = setTimeout(flushReading,180);
});
window.addEventListener("resize",()=>{ if (reading) preferences(); });
window.addEventListener("pagehide",flushReading);
document.addEventListener("visibilitychange",()=>{ if (document.hidden) flushReading(); });
render();
