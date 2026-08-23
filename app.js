/* =========================================================
   OB-GYN QUESTION BANK — app.js
   ========================================================= */
(function(){
"use strict";

const RAW = window.__DATA_RAW__;

// Tag every question with a stable global id
const DATA = RAW.map((q,i)=>Object.assign({}, q, {gid:i}));
const SECTIONS = [...new Set(DATA.map(q=>q.sec))];
const bySection = {};
SECTIONS.forEach(s=>{ bySection[s] = DATA.filter(q=>q.sec===s); });

/* ----- storage ----- */
const LS_KEY = 'obgyn_bank_v1';
function loadState(){
  try{
    const raw = localStorage.getItem(LS_KEY);
    if(raw) return JSON.parse(raw);
  }catch(e){}
  return { sectionBest:{}, flagged:{}, missed:{}, muted:false, seenIntro:false };
}
function saveState(){
  try{ localStorage.setItem(LS_KEY, JSON.stringify(STATE)); }catch(e){}
}
const STATE = loadState();
if(!STATE.sectionBest) STATE.sectionBest = {};
if(!STATE.flagged) STATE.flagged = {};
if(!STATE.missed) STATE.missed = {};

/* ----- audio (WebAudio synthesized, no external files) ----- */
let actx = null;
function ac(){ if(!actx) actx = new (window.AudioContext||window.webkitAudioContext)(); return actx; }
function envGain(ctx, t0, peak, dur){
  const g = ctx.createGain();
  g.gain.setValueAtTime(0, t0);
  g.gain.linearRampToValueAtTime(peak, t0+0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t0+dur);
  return g;
}
function tone(freq, t0, dur, type, peak, ctx){
  const o = ctx.createOscillator();
  o.type = type||'sine';
  o.frequency.setValueAtTime(freq, t0);
  const g = envGain(ctx, t0, peak==null?0.18:peak, dur);
  o.connect(g).connect(ctx.destination);
  o.start(t0); o.stop(t0+dur+0.02);
}
function noiseBurst(t0, dur, peak, ctx){
  const bufferSize = Math.floor(ctx.sampleRate*dur);
  const buf = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for(let i=0;i<bufferSize;i++){ data[i] = (Math.random()*2-1) * (1 - i/bufferSize); }
  const src = ctx.createBufferSource();
  src.buffer = buf;
  const filt = ctx.createBiquadFilter();
  filt.type='bandpass'; filt.frequency.value = 1800; filt.Q.value = 0.7;
  const g = envGain(ctx, t0, peak==null?0.14:peak, dur);
  src.connect(filt).connect(g).connect(ctx.destination);
  src.start(t0);
}
function playCorrect(){
  if(STATE.muted) return;
  try{
    const ctx = ac(); const t0 = ctx.currentTime;
    for(let i=0;i<5;i++){ noiseBurst(t0 + i*0.045, 0.09, 0.10, ctx); }
    [523.25, 659.25, 783.99, 1046.5].forEach((f,i)=>{
      tone(f, t0 + 0.05 + i*0.06, 0.32, 'triangle', 0.14, ctx);
    });
  }catch(e){}
}
function playWrong(){
  if(STATE.muted) return;
  try{
    const ctx = ac(); const t0 = ctx.currentTime;
    tone(311.1, t0, 0.26, 'sine', 0.15, ctx);
    tone(233.1, t0+0.14, 0.34, 'sine', 0.13, ctx);
  }catch(e){}
}
function playFinishGreat(){
  if(STATE.muted) return;
  try{
    const ctx = ac(); const t0 = ctx.currentTime;
    [523.25,659.25,783.99,1046.5,1318.5].forEach((f,i)=>{
      tone(f, t0+i*0.09, 0.4, 'triangle', 0.13, ctx);
    });
    for(let i=0;i<8;i++){ noiseBurst(t0+0.05+i*0.05, 0.09, 0.08, ctx); }
  }catch(e){}
}
function playClick(){
  if(STATE.muted) return;
  try{ const ctx = ac(); tone(700, ctx.currentTime, 0.06, 'sine', 0.06, ctx); }catch(e){}
}

/* ----- confetti ----- */
function fireConfetti(n){
  const layer = document.getElementById('confettiLayer');
  const colors = ['#8B4A6B','#C99A54','#6B5B95','#3F8759','#D8B9C8'];
  for(let i=0;i<(n||36);i++){
    const el = document.createElement('div');
    el.className = 'confetti-piece';
    const size = 6 + Math.random()*6;
    el.style.width = size+'px';
    el.style.height = (size*0.4+4)+'px';
    el.style.left = (Math.random()*100)+'vw';
    el.style.background = colors[Math.floor(Math.random()*colors.length)];
    const dur = 2.2 + Math.random()*1.6;
    el.style.animationDuration = dur+'s';
    el.style.animationDelay = (Math.random()*0.4)+'s';
    layer.appendChild(el);
    setTimeout(()=>el.remove(), (dur+0.5)*1000);
  }
}

/* ----- toast ----- */
function toast(msg){
  const wrap = document.getElementById('toastWrap');
  const el = document.createElement('div');
  el.className = 'toast';
  el.textContent = msg;
  wrap.appendChild(el);
  setTimeout(()=>el.remove(), 2200);
}

/* ----- icons ----- */
const ICONS = {
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>',
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
  volOn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/></svg>',
  volOff: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>',
  bar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/></svg>',
  flag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>',
  cross: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
  chevR: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>',
  chevL: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>',
  target: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
  cards: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="6" width="14" height="14" rx="2"/><path d="M8 2h12a2 2 0 0 1 2 2v12"/></svg>',
  shuffle: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 3 21 3 21 8"/><line x1="4" y1="20" x2="21" y2="3"/><polyline points="21 16 21 21 16 21"/><line x1="15" y1="15" x2="21" y2="21"/><line x1="4" y1="4" x2="9" y2="9"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
  play: '<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="6 3 20 12 6 21 6 3"/></svg>',
  redo: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>',
  empty: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="8" y1="12" x2="16" y2="12"/></svg>',
  star: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
  sparkle: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l1.8 5.9L20 10l-6.2 2.1L12 18l-1.8-5.9L4 10l6.2-2.1L12 2z"/></svg>'
};

/* ----- app state ----- */
let VIEW = 'home';
let currentSection = null;
let currentMode = 'quiz'; // quiz | flash | review-missed
let quizOrder = [];
let quizAnswers = {};
let quizCurrent = 0;
let quizFlagsSession = new Set();
let flashOrder = [];
let flashCurrent = 0;
let searchTerm = '';

const app = document.getElementById('app');

/* ----- helpers ----- */
function shuffle(arr){
  const a = arr.slice();
  for(let i=a.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [a[i],a[j]]=[a[j],a[i]];
  }
  return a;
}
function sectionStats(sec){
  const qs = bySection[sec];
  const best = STATE.sectionBest[sec];
  return { total: qs.length, best: best ? best : null };
}
function overallProgress(){
  let totalBestPct = 0, sectionsWithScore = 0;
  SECTIONS.forEach(s=>{
    const b = STATE.sectionBest[s];
    if(b){ sectionsWithScore++; totalBestPct += b.pct; }
  });
  return { sectionsWithScore, totalSections: SECTIONS.length, avgPct: sectionsWithScore?Math.round(totalBestPct/sectionsWithScore):0 };
}
function flaggedList(){
  return DATA.filter(q=>STATE.flagged[q.gid]);
}
function missedList(sec){
  const src = sec ? bySection[sec] : DATA;
  return src.filter(q=>STATE.missed[q.gid]);
}

/* ----- render: shell pieces ----- */
function pulseHeroSVG(animated){
  return `<svg viewBox="0 0 240 70" preserveAspectRatio="none">
    <polyline points="0,35 40,35 52,10 64,60 76,20 88,35 240,35" fill="none" stroke="var(--plum)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" ${animated? 'style="stroke-dasharray:400;stroke-dashoffset:400;animation:pulseDraw 2.6s ease-in-out infinite"':''}/>
  </svg>
  <style>@keyframes pulseDraw{0%{stroke-dashoffset:400;}55%{stroke-dashoffset:0;}100%{stroke-dashoffset:-400;}}</style>`;
}

function renderTopbar(){
  return `
  <div class="topbar">
    <div class="brand">
      <div class="mark"><svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-4.6-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.4-9.5 9-9.5 9z"/></svg></div>
      <div class="titles">
        <h1>Ob&amp;Gyn Bank</h1>
        <p>Verified Question Bank</p>
      </div>
    </div>
    <div class="controls">
      <button class="icon-btn ${STATE.muted?'muted':''}" id="btnMute" title="Sound">${STATE.muted?ICONS.volOff:ICONS.volOn}</button>
    </div>
  </div>`;
}

/* ----- birthday photo panel ----- */
function renderBirthdayPanel(){
  return `
  <div class="bday-panel">
    <div class="bday-frame">
      <div class="bday-frame__ring">
        <div class="bday-frame__photo">
          <img src="doctor.jpeg" alt="Doctor portrait">
        </div>
      </div>
    </div>
    <div class="bday-caption">Happy Birthday Mam</div>
    <div class="bday-sub">Thiga
      <b>means believe yourself</b>
    </div>
    <div class="bday-stars">${ICONS.sparkle}${ICONS.sparkle}${ICONS.sparkle}</div>
  </div>`;
}

/* ----- HOME VIEW ----- */
function renderHome(){
  const prog = overallProgress();
  const filtered = searchTerm
    ? SECTIONS.filter(s=>s.toLowerCase().includes(searchTerm.toLowerCase()))
    : SECTIONS;

  const cards = filtered.map(sec=>{
    const st = sectionStats(sec);
    const pct = st.best ? st.best.pct : 0;
    const mastered = st.best && st.best.pct >= 90;
    const started = !!st.best;
    return `<button class="sec-card" data-sec="${escAttr(sec)}">
      ${mastered ? `<span class="sec-badge mastered">Mastered</span>` : (started ? `<span class="sec-badge progress">${pct}%</span>` : '')}
      <div class="top-row">
        <h3>${esc(sec)}</h3>
        <span class="count">${st.total} Qs</span>
      </div>
      <div class="progress-track"><div class="progress-fill ${mastered?'done':''}" style="width:${pct}%"></div></div>
      <div class="meta-row">
        <span>${started ? `Last score` : 'Not started'}</span>
        <span class="best">${started ? st.best.correct+'/'+st.best.total : '—'}</span>
      </div>
    </button>`;
  }).join('');

  const flagged = flaggedList().length;

  app.innerHTML = `
  ${renderTopbar()}
  <div class="wrap">
    ${renderBirthdayPanel()}
    <div class="hero">
      <div class="hero-pulse">${pulseHeroSVG(true)}</div>
      <div class="hero-text">
        <p class="eyebrow">Obstetrics &amp; Gynecology</p>
        <h2>Study by section</h2>
        <p>${DATA.length} questions across ${SECTIONS.length} topics. Pick a section to start, review your misses, or drill flashcards.</p>
      </div>
      <div class="hero-stat">
        <b>${prog.avgPct}%</b>
        <span>${prog.sectionsWithScore}/${prog.totalSections} sections attempted</span>
      </div>
    </div>

    <div class="section-toolbar">
      <div class="search-box">
        ${ICONS.search}<input id="searchInput" type="text" placeholder="Search a topic…" value="${escAttr(searchTerm)}">
      </div>
      <button class="chip-btn" id="btnMissedAll">${ICONS.flag} Missed (${Object.keys(STATE.missed).length})</button>
      <button class="chip-btn" id="btnFlaggedAll">${ICONS.star} Flagged (${flagged})</button>
    </div>

    <div class="section-grid">${cards || `<div class="empty-state">${ICONS.empty}<div>No topics match "${esc(searchTerm)}".</div></div>`}</div>
  </div>
  `;

  const searchInput = document.getElementById('searchInput');
  searchInput.addEventListener('input', e=>{
    searchTerm = e.target.value;
    renderHome();
    const v = document.getElementById('searchInput');
    v.focus();
    v.setSelectionRange(v.value.length, v.value.length);
  });

  document.querySelectorAll('.sec-card').forEach(el=>{
    el.addEventListener('click', ()=>{ playClick(); openSetup(el.dataset.sec); });
  });
  document.getElementById('btnMissedAll').addEventListener('click', ()=>{ playClick(); openMissedReview(null); });
  document.getElementById('btnFlaggedAll').addEventListener('click', ()=>{ playClick(); openFlaggedReview(); });

  bindTopbar();
}

function bindTopbar(){
  const m = document.getElementById('btnMute');
  if(m) m.addEventListener('click', ()=>{
    STATE.muted = !STATE.muted; saveState();
    m.classList.toggle('muted', STATE.muted);
    m.innerHTML = STATE.muted?ICONS.volOff:ICONS.volOn;
    if(!STATE.muted){ playClick(); }
  });
}

/* ----- SETUP VIEW (per section) ----- */
let setupMode = 'quiz';
let setupCount = 'all';

function openSetup(sec){
  currentSection = sec;
  setupMode = 'quiz';
  const total = bySection[sec].length;
  setupCount = total <= 20 ? 'all' : 20;
  VIEW = 'setup';
  renderSetup();
}

function renderSetup(){
  const sec = currentSection;
  const qs = bySection[sec];
  const total = qs.length;
  const missedInSec = missedList(sec).length;
  const counts = [10,20,total].filter((v,i,a)=>v<=total && a.indexOf(v)===i);

  app.innerHTML = `
  ${renderTopbar()}
  <div class="wrap">
    <div class="setup-card">
      <button class="back-link" id="backHome">${ICONS.back} All sections</button>
      <h2>${esc(sec)}</h2>
      <p class="sub">${total} questions in this topic${missedInSec?` · ${missedInSec} previously missed`:''}</p>

      <div class="setup-row">
        <label>Study mode</label>
        <div class="mode-grid">
          <div class="mode-opt ${setupMode==='quiz'?'sel':''}" data-mode="quiz">
            <div class="ic">${ICONS.target}</div>
            <div><strong>Quiz mode</strong><span>Multiple choice, scored with explanations</span></div>
          </div>
          <div class="mode-opt ${setupMode==='flash'?'sel':''}" data-mode="flash">
            <div class="ic">${ICONS.cards}</div>
            <div><strong>Flashcards</strong><span>Question &rarr; tap to reveal the answer</span></div>
          </div>
        </div>
      </div>

      <div class="setup-row" id="countRow">
        <label>How many questions</label>
        <div class="count-pills">${counts.map(c=>`<button class="pill ${String(setupCount)===String(c)?'sel':''}" data-count="${c}">${c===total?'All ('+total+')':c}</button>`).join('')}
        ${missedInSec>0?`<button class="pill ${setupCount==='missed'?'sel':''}" data-count="missed">Missed only (${missedInSec})</button>`:''}
        </div>
      </div>

      <button class="start-btn" id="btnStart">${ICONS.play} Start ${setupMode==='quiz'?'quiz':'flashcards'}</button>
    </div>
  </div>
  `;

  document.getElementById('backHome').addEventListener('click', ()=>{ playClick(); VIEW='home'; renderHome(); });

  document.querySelectorAll('.mode-opt').forEach(el=>{
    el.addEventListener('click', ()=>{ playClick(); setupMode = el.dataset.mode; renderSetup(); });
  });
  document.querySelectorAll('.pill').forEach(el=>{
    el.addEventListener('click', ()=>{ playClick(); setupCount = el.dataset.count; renderSetup(); });
  });

  document.getElementById('btnStart').addEventListener('click', ()=>{
    playClick();
    let pool;
    if(setupCount === 'missed'){ pool = missedList(sec); }
    else if(setupCount === 'all' || Number(setupCount) >= total){ pool = qs; }
    else { pool = shuffle(qs).slice(0, Number(setupCount)); }

    if(!pool.length){ toast('No questions available for this option.'); return; }

    if(setupMode === 'quiz'){ startQuiz(pool); } else { startFlash(pool); }
  });

  bindTopbar();
}

/* ----- QUIZ RUN ----- */
function startQuiz(pool){
  quizOrder = shuffle(pool);
  quizAnswers = {};
  quizCurrent = 0;
  quizFlagsSession = new Set();
  VIEW = 'quiz';
  renderQuiz();
}

function renderQuiz(){
  const item = quizOrder[quizCurrent];
  const total = quizOrder.length;
  const answered = Object.keys(quizAnswers).length;
  const correctCount = Object.values(quizAnswers).filter(a=>a.correct).length;
  const wrongCount = answered - correctCount;
  const chosen = quizAnswers[item.gid];
  const isFlagged = !!STATE.flagged[item.gid];

  const optsHtml = Object.keys(item.opts).map(letter=>{
    let cls = 'opt';
    let markIcon = '';
    if(chosen){
      cls += ' disabled';
      if(letter === item.answer){ cls += ' correct'; markIcon = ICONS.check; }
      else if(letter === chosen.picked){ cls += ' wrong'; markIcon = ICONS.cross; }
      else { cls += ' faded'; }
    }
    return `<button class="${cls}" data-letter="${letter}" ${chosen?'disabled':''}>
      <span class="letter">${letter}</span>
      <span>${esc(item.opts[letter])}</span>
      ${markIcon?`<span class="mark-ic">${markIcon}</span>`:''}
    </button>`;
  }).join('');

  let explainHtml = '';
  if(chosen){
    const ok = chosen.correct;
    explainHtml = `<div class="explain-box show ${ok?'ok':'no'}">
      <span class="tag">${ok?'Correct':'Not quite'}</span><br>
      <b>Correct answer: ${item.answer}.</b> ${item.explain ? esc(item.explain) : ''}
    </div>`;
  }

  app.innerHTML = `
  ${renderTopbar()}
  <div class="wrap">
    <div class="quiz-head">
      <button class="qback" id="qBack" title="Exit quiz">${ICONS.back}</button>
      <div class="quiz-progress">
        <div class="label-row"><span>${esc(currentSection)}</span><b>${quizCurrent+1} / ${total}</b></div>
        <div class="quiz-track"><div class="quiz-fill" style="width:${((quizCurrent)/total)*100}%"></div></div>
      </div>
      <div class="quiz-stats-mini">
        <span class="mini-stat correct">${ICONS.check}${correctCount}</span>
        <span class="mini-stat wrong">${ICONS.cross}${wrongCount}</span>
      </div>
    </div>

    <div class="q-card">
      <div class="q-eyebrow">
        Question ${quizCurrent+1}
        <button class="flag-btn ${isFlagged?'on':''}" id="flagBtn" title="Flag for later">${ICONS.star}</button>
      </div>
      <p class="q-text">${esc(item.q)}</p>
      <div class="opt-list">${optsHtml}</div>
      ${explainHtml}
    </div>

    <div class="quiz-foot">
      <button class="nav-btn" id="prevBtn" ${quizCurrent===0?'disabled':''}>${ICONS.chevL} Back</button>
      <button class="nav-btn next" id="nextBtn" ${chosen?'':'disabled'}>${quizCurrent===total-1?'Finish':'Next'} ${ICONS.chevR}</button>
    </div>
  </div>
  `;

  document.getElementById('qBack').addEventListener('click', ()=>{ playClick(); VIEW='setup'; renderSetup(); });

  document.getElementById('flagBtn').addEventListener('click', ()=>{
    playClick();
    STATE.flagged[item.gid] = !STATE.flagged[item.gid];
    if(!STATE.flagged[item.gid]) delete STATE.flagged[item.gid];
    saveState();
    renderQuiz();
  });

  if(!chosen){
    document.querySelectorAll('.opt').forEach(el=>{
      el.addEventListener('click', ()=>{
        const letter = el.dataset.letter;
        const correct = letter === item.answer;
        quizAnswers[item.gid] = { picked: letter, correct };
        if(correct){
          delete STATE.missed[item.gid];
          playCorrect();
        } else {
          STATE.missed[item.gid] = true;
          playWrong();
        }
        saveState();
        renderQuiz();
      });
    });
  }

  document.getElementById('prevBtn').addEventListener('click', ()=>{
    playClick(); quizCurrent = Math.max(0, quizCurrent-1); renderQuiz();
  });
  document.getElementById('nextBtn').addEventListener('click', ()=>{
    playClick();
    if(quizCurrent < total-1){ quizCurrent++; renderQuiz(); }
    else { finishQuiz(); }
  });

  bindTopbar();

  // keyboard support
  document.onkeydown = (e)=>{
    if(VIEW !== 'quiz') return;
    const item2 = quizOrder[quizCurrent];
    const chosen2 = quizAnswers[item2.gid];
    const letters = Object.keys(item2.opts);
    if(!chosen2 && ['1','2','3','4','5'].includes(e.key)){
      const idx = Number(e.key)-1;
      if(letters[idx]){ document.querySelectorAll('.opt')[idx].click(); }
    } else if(e.key === 'ArrowRight' && chosen2){
      document.getElementById('nextBtn').click();
    } else if(e.key === 'ArrowLeft'){
      document.getElementById('prevBtn').click();
    }
  };
}

function finishQuiz(){
  const total = quizOrder.length;
  let correct = 0;
  quizOrder.forEach(item=>{ if(quizAnswers[item.gid] && quizAnswers[item.gid].correct) correct++; });
  const pct = Math.round((correct/total)*100);

  // save best score for this section if this run was on a real section
  if(SECTIONS.includes(currentSection)){
    const prevBest = STATE.sectionBest[currentSection];
    if(!prevBest || pct >= prevBest.pct){
      STATE.sectionBest[currentSection] = { correct, total, pct };
    }
  }
  saveState();

  VIEW = 'results';
  renderResults(correct, total, pct);
  if(pct >= 90){ playFinishGreat(); fireConfetti(46); }
}

function renderResults(correct, total, pct){
  const wrong = total - correct;
  const grade = pct>=90?'Excellent':pct>=75?'Pass — strong':pct>=60?'Pass':'Needs review';
  const gradeClass = pct>=75?'good':pct>=60?'mid':'low';
  const circumference = 2*Math.PI*62;
  const offset = circumference * (1 - pct/100);

  app.innerHTML = `
  ${renderTopbar()}
  <div class="wrap">
    <div class="results-card">
      <div class="results-ring">
        <svg width="150" height="150" viewBox="0 0 150 150">
          <circle class="bg" cx="75" cy="75" r="62" fill="none" stroke-width="12"/>
          <circle class="fg" cx="75" cy="75" r="62" fill="none" stroke-width="12" stroke-dasharray="${circumference}" stroke-dashoffset="${circumference}" id="ringFg"/>
        </svg>
        <div class="num"><b>${correct}</b><span>/ ${total}</span></div>
      </div>
      <h2 class="results-grade ${gradeClass}">${grade} · ${pct}%</h2>
      <p class="results-sub">${esc(currentSection)} — ${correct} correct, ${wrong} missed</p>
      <div class="results-actions">
        ${wrong>0?`<button class="chip-btn" id="btnReviewWrong">${ICONS.flag} Review missed (${wrong})</button>`:''}
        <button class="chip-btn" id="btnRetry">${ICONS.redo} Retry section</button>
        <button class="chip-btn primary" id="btnHome2">${ICONS.back} All sections</button>
      </div>
    </div>
  </div>
  `;

  requestAnimationFrame(()=>{
    const ring = document.getElementById('ringFg');
    if(ring) ring.style.strokeDashoffset = String(offset);
  });

  const wrongItems = quizOrder.filter(item=> quizAnswers[item.gid] && !quizAnswers[item.gid].correct);
  if(wrongItems.length){
    const btn = document.getElementById('btnReviewWrong');
    if(btn) btn.addEventListener('click', ()=>{
      playClick();
      openMissedReview(currentSection, wrongItems);
    });
  }
  document.getElementById('btnRetry').addEventListener('click', ()=>{ playClick(); startQuiz(bySection[currentSection] || quizOrder); });
  document.getElementById('btnHome2').addEventListener('click', ()=>{ playClick(); VIEW='home'; renderHome(); });

  bindTopbar();
}

/* ----- MISSED / FLAGGED REVIEW (reuses quiz engine in review form) ----- */
function openMissedReview(sec, explicitList){
  const pool = explicitList || missedList(sec);
  if(!pool.length){ toast('Nothing to review here yet.'); return; }
  currentSection = sec || 'Missed questions';
  startQuiz(pool);
}
function openFlaggedReview(){
  const pool = flaggedList();
  if(!pool.length){ toast("You haven't flagged any questions yet."); return; }
  currentSection = 'Flagged questions';
  startQuiz(pool);
}

/* ----- FLASHCARDS ----- */
function startFlash(pool){
  flashOrder = shuffle(pool);
  flashCurrent = 0;
  VIEW = 'flash';
  renderFlash();
}

function renderFlash(){
  const item = flashOrder[flashCurrent];
  const total = flashOrder.length;
  const isFlagged = !!STATE.flagged[item.gid];

  app.innerHTML = `
  ${renderTopbar()}
  <div class="wrap">
    <div class="quiz-head">
      <button class="qback" id="qBack">${ICONS.back}</button>
      <div class="quiz-progress">
        <div class="label-row"><span>${esc(currentSection)} · Flashcards</span><b>${flashCurrent+1} / ${total}</b></div>
        <div class="quiz-track"><div class="quiz-fill" style="width:${((flashCurrent)/total)*100}%"></div></div>
      </div>
      <button class="flag-btn ${isFlagged?'on':''}" id="flagBtn" style="margin-left:2px">${ICONS.star}</button>
    </div>

    <div class="flash-wrap">
      <div class="flash-card" id="flashCard">
        <div class="flash-inner">
          <div class="flash-face front">
            <p class="cue">Tap to reveal</p>
            <p>${esc(item.q)}</p>
          </div>
          <div class="flash-face back">
            <p class="cue">Answer</p>
            <p class="ans">${item.answer}. ${esc(item.opts[item.answer])}</p>
            ${item.explain?`<p style="font-family:var(--sans); font-size:13.5px; color:var(--ink-soft); font-weight:400;">${esc(item.explain)}</p>`:''}
          </div>
        </div>
      </div>
      <div class="flash-nav">
        <button class="nav-btn" id="fPrev" ${flashCurrent===0?'disabled':''}>${ICONS.chevL} Prev</button>
        <button class="nav-btn next" id="fNext">${flashCurrent===total-1?'Done':'Next'} ${ICONS.chevR}</button>
      </div>
    </div>
  </div>
  `;

  document.getElementById('qBack').addEventListener('click', ()=>{ playClick(); VIEW='setup'; renderSetup(); });
  document.getElementById('flagBtn').addEventListener('click', ()=>{
    playClick();
    STATE.flagged[item.gid] = !STATE.flagged[item.gid];
    if(!STATE.flagged[item.gid]) delete STATE.flagged[item.gid];
    saveState(); renderFlash();
  });
  document.getElementById('flashCard').addEventListener('click', function(){
    playClick(); this.classList.toggle('flipped');
  });
  document.getElementById('fPrev').addEventListener('click', ()=>{
    playClick(); flashCurrent = Math.max(0, flashCurrent-1); renderFlash();
  });
  document.getElementById('fNext').addEventListener('click', ()=>{
    playClick();
    if(flashCurrent < total-1){ flashCurrent++; renderFlash(); }
    else { VIEW='setup'; toast('Flashcard deck complete.'); renderSetup(); }
  });

  bindTopbar();

  document.onkeydown = (e)=>{
    if(VIEW!=='flash') return;
    if(e.key===' '){ e.preventDefault(); document.getElementById('flashCard').click(); }
    else if(e.key==='ArrowRight'){ document.getElementById('fNext').click(); }
    else if(e.key==='ArrowLeft'){ document.getElementById('fPrev').click(); }
  };
}

/* ----- utils: escaping ----- */
function esc(s){
  if(s==null) return '';
  return String(s).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function escAttr(s){ return esc(s); }

/* ----- boot ----- */
renderHome();

})();
