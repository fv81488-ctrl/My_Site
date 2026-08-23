<!DOCTYPE html>
<html lang="en" dir="ltr">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Ob&amp;Gyn Bank — MCQ Question Bank</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400;0,9..144,500;0,9..144,600;0,9..144,700;1,9..144,500&family=Inter:wght@400;500;600;700;800&family=IBM+Plex+Mono:wght@400;500;600&display=swap" rel="stylesheet">
<style>
/* ============ TOKENS ============ */
:root{
  --paper:#FBF7F9;
  --panel:#FFFFFF;
  --ink:#2B2438;
  --ink-soft:#645A72;
  --muted:#9A8FA8;
  --line:#EBE0E6;
  --line-strong:#DDD0D9;
  --plum:#8B4A6B;
  --plum-deep:#6B3550;
  --plum-tint:#F5E9EF;
  --lav:#6B5B95;
  --lav-tint:#EEEAF6;
  --gold:#C99A54;
  --gold-tint:#FBF1E1;
  --good:#3F8759;
  --good-bg:#E7F4EC;
  --good-deep:#2C6B42;
  --bad:#B84C4C;
  --bad-bg:#FBEAEA;
  --bad-deep:#963B3B;
  --radius-sm:8px;
  --radius:14px;
  --radius-lg:22px;
  --shadow-sm:0 1px 2px rgba(43,36,56,.04), 0 2px 8px rgba(43,36,56,.05);
  --shadow:0 4px 16px rgba(43,36,56,.07), 0 1px 3px rgba(43,36,56,.06);
  --shadow-lg:0 12px 40px rgba(43,36,56,.14), 0 2px 8px rgba(43,36,56,.08);
  --serif:"Fraunces","Palatino Linotype",Georgia,serif;
  --sans:"Inter",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;
  --mono:"IBM Plex Mono","SF Mono",Menlo,Consolas,monospace;
}
*{box-sizing:border-box;}
html,body{margin:0;padding:0;}
body{
  background:var(--paper);
  color:var(--ink);
  font-family:var(--sans);
  line-height:1.5;
  -webkit-font-smoothing:antialiased;
  min-height:100vh;
}
@media (prefers-reduced-motion: reduce){
  *{animation-duration:.001ms !important; animation-iteration-count:1 !important;
    transition-duration:.001ms !important; scroll-behavior:auto !important;}
}
::selection{background:var(--plum-tint); color:var(--plum-deep);}
a{color:inherit;}
button{font-family:inherit;}
button:focus-visible, [tabindex]:focus-visible, input:focus-visible{
  outline:3px solid var(--lav);
  outline-offset:2px;
}

/* ============ TOPBAR ============ */
.topbar{
  position:sticky; top:0; z-index:60;
  background:linear-gradient(180deg, var(--plum-deep), #5A2C41);
  color:#fff;
  padding:14px 20px;
  display:flex; align-items:center; justify-content:space-between; gap:14px;
  box-shadow:0 2px 14px rgba(0,0,0,.15);
}
.topbar .brand{display:flex; align-items:center; gap:12px; min-width:0;}
.topbar .mark{
  width:38px; height:38px; flex:none; border-radius:11px;
  background:linear-gradient(145deg, var(--gold), #B9843F);
  display:flex; align-items:center; justify-content:center;
  box-shadow:inset 0 1px 1px rgba(255,255,255,.35), 0 2px 6px rgba(0,0,0,.2);
}
.topbar .mark svg{width:20px; height:20px;}
.topbar .titles{min-width:0;}
.topbar .titles h1{
  font-family:var(--serif); font-weight:600; font-size:17px; margin:0;
  letter-spacing:.1px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;
}
.topbar .titles p{
  margin:1px 0 0; font-size:10.5px; letter-spacing:1.2px; text-transform:uppercase;
  color:#D8B9C8; font-family:var(--mono);
}
.topbar .controls{display:flex; align-items:center; gap:8px; flex:none;}
.icon-btn{
  width:36px; height:36px; border-radius:10px; border:1px solid rgba(255,255,255,.18);
  background:rgba(255,255,255,.08); color:#fff; cursor:pointer;
  display:flex; align-items:center; justify-content:center;
  transition:background .15s ease, transform .1s ease;
}
.icon-btn:hover{background:rgba(255,255,255,.18);}
.icon-btn:active{transform:scale(.94);}
.icon-btn svg{width:18px; height:18px;}
.icon-btn.muted svg{opacity:.55;}

/* ============ LAYOUT ============ */
.wrap{max-width:920px; margin:0 auto; padding:26px 18px 100px;}
.view{display:none;}
.view.active{display:block;}

/* ============ BIRTHDAY / PHOTO PANEL ============ */
.bday-panel{
  background:linear-gradient(160deg, var(--panel), var(--gold-tint) 140%);
  border:1px solid var(--line);
  border-radius:var(--radius-lg);
  padding:26px 22px 24px;
  margin-bottom:22px;
  box-shadow:var(--shadow-sm);
  display:flex;
  flex-direction:column;
  align-items:center;
  text-align:center;
  position:relative;
  overflow:hidden;
}
.bday-panel::before{
  content:"";
  position:absolute; left:-50px; bottom:-50px; width:200px; height:200px;
  background:radial-gradient(circle, var(--plum-tint) 0%, transparent 70%);
  pointer-events:none;
}
.bday-frame{
  position:relative;
  width:168px; height:168px;
  border-radius:50%;
  padding:6px;
  background:
    conic-gradient(from 0deg,
      #F4DFA6, #C99A54, #8A6218, #C99A54, #F4DFA6,
      #C99A54, #8A6218, #C99A54, #F4DFA6);
  box-shadow:
    0 0 0 1px rgba(138,98,24,.35),
    0 10px 26px rgba(139,74,107,.22),
    0 2px 8px rgba(43,36,56,.12);
  z-index:1;
}
.bday-frame__ring{
  width:100%; height:100%;
  border-radius:50%;
  padding:4px;
  background:var(--panel);
}
.bday-frame__photo{
  width:100%; height:100%;
  border-radius:50%;
  overflow:hidden;
  border:2px solid #F4DFA6;
  background:var(--panel);
}
.bday-frame__photo img{
  width:100%; height:100%;
  object-fit:cover;
  display:block;
}
.bday-caption{
  margin-top:16px;
  font-family:var(--serif);
  font-size:20px;
  font-weight:600;
  color:var(--plum-deep);
  letter-spacing:.2px;
}
.bday-sub{
  margin-top:4px;
  font-family:var(--mono);
  font-size:12px;
  letter-spacing:1.1px;
  text-transform:uppercase;
  color:var(--gold-deep, #8A6218);
}
.bday-sub b{
  font-family:var(--serif);
  text-transform:none;
  letter-spacing:0;
  font-size:14px;
  color:var(--ink-soft);
  font-weight:500;
  display:block;
  margin-top:2px;
}
.bday-stars{
  margin-top:10px;
  display:flex; gap:6px; color:var(--gold);
}
.bday-stars svg{width:16px; height:16px;}

/* ============ HOME / SECTIONS ============ */
.hero{
  background:linear-gradient(160deg, var(--panel), var(--plum-tint) 130%);
  border:1px solid var(--line);
  border-radius:var(--radius-lg);
  padding:22px 22px;
  margin-bottom:22px;
  display:grid;
  grid-template-columns:auto 1fr auto;
  align-items:center; gap:18px;
  box-shadow:var(--shadow-sm);
  position:relative; overflow:hidden;
}
.hero::after{
  content:"";
  position:absolute; right:-40px; top:-40px; width:180px; height:180px;
  background:radial-gradient(circle, var(--gold-tint) 0%, transparent 70%);
  pointer-events:none;
}
.hero-pulse{flex:none; width:84px; height:50px;}
.hero-pulse svg{width:100%; height:100%; display:block;}
.hero-text{min-width:0;}
.hero-text .eyebrow{
  font-family:var(--mono); font-size:10.5px; letter-spacing:1.2px; text-transform:uppercase;
  color:var(--plum); font-weight:600; margin:0 0 4px; white-space:nowrap;
}
.hero-text h2{
  font-family:var(--serif); font-size:21px; font-weight:600; margin:0 0 6px; color:var(--ink);
  white-space:nowrap;
}
.hero-text p{margin:0; color:var(--ink-soft); font-size:13px; max-width:38ch;}
.hero-stat{
  text-align:right; flex:none; font-family:var(--mono);
}
.hero-stat b{display:block; font-size:22px; font-family:var(--serif); font-weight:600; color:var(--plum-deep); white-space:nowrap;}
.hero-stat span{font-size:10px; color:var(--muted); letter-spacing:.3px; white-space:nowrap;}
@media (max-width:600px){
  .hero{grid-template-columns:auto 1fr; row-gap:14px;}
  .hero-stat{grid-column:1/-1; text-align:left; display:flex; align-items:baseline; gap:8px;}
  .hero-stat b{font-size:20px;}
  .hero-text h2{white-space:normal; font-size:19px;}
  .hero-text p{max-width:none;}
  .bday-frame{width:140px; height:140px;}
}

.section-toolbar{
  display:flex; align-items:center; gap:10px; margin-bottom:16px; flex-wrap:wrap;
}
.search-box{
  flex:1; min-width:180px; position:relative;
}
.search-box input{
  width:100%; padding:11px 14px 11px 38px; border-radius:12px; border:1px solid var(--line-strong);
  background:var(--panel); font-size:14px; color:var(--ink);
}
.search-box svg{
  position:absolute; left:12px; top:50%; transform:translateY(-50%);
  width:16px; height:16px; color:var(--muted); pointer-events:none;
}
.chip-btn{padding:10px 16px; border-radius:12px; border:1px solid var(--line-strong);
  background:var(--panel); color:var(--ink-soft); font-size:13px; font-weight:600;
  cursor:pointer; white-space:nowrap; transition:all .15s ease;
  display:inline-flex; align-items:center; gap:7px;
}
.chip-btn svg{width:15px; height:15px; flex:none;}
.chip-btn:hover{border-color:var(--plum); color:var(--plum);}
.chip-btn.primary{background:var(--plum); border-color:var(--plum); color:#fff;}
.chip-btn.primary:hover{background:var(--plum-deep);}

.section-grid{
  display:grid; grid-template-columns:repeat(auto-fill, minmax(255px, 1fr));
  gap:12px;
}
.sec-card{
  background:var(--panel); border:1px solid var(--line); border-radius:var(--radius);
  padding:17px 18px; cursor:pointer; text-align:left;
  transition:transform .14s ease, box-shadow .14s ease, border-color .14s ease;
  display:flex; flex-direction:column; gap:10px; position:relative;
}
.sec-card:hover{transform:translateY(-2px); box-shadow:var(--shadow); border-color:var(--line-strong);}
.sec-card:active{transform:translateY(0);}
.sec-card .top-row{display:flex; align-items:flex-start; justify-content:space-between; gap:10px;}
.sec-card h3{
  font-family:var(--serif); font-size:16px; font-weight:600; margin:0; line-height:1.3;
  color:var(--ink);
}
.sec-card .count{
  flex:none; font-family:var(--mono); font-size:11px; color:var(--muted);
  background:var(--paper); border:1px solid var(--line); border-radius:20px; padding:3px 9px;
  white-space:nowrap;
}
.sec-badge{
  position:absolute; top:-7px; right:14px;
  font-size:10px; font-weight:700; letter-spacing:.4px; text-transform:uppercase;
  padding:3px 9px; border-radius:20px; font-family:var(--mono);
}
.sec-badge.mastered{background:var(--good-bg); color:var(--good-deep); border:1px solid #C7E6D1;}
.sec-badge.progress{background:var(--gold-tint); color:#8A6218; border:1px solid #EBD5A8;}
.progress-track{
  height:7px; border-radius:6px; background:var(--paper); overflow:hidden; border:1px solid var(--line);
}
.progress-fill{height:100%; border-radius:6px; background:linear-gradient(90deg, var(--plum), var(--lav)); transition:width .4s ease;}
.progress-fill.done{background:linear-gradient(90deg, var(--good), #57A473);}
.sec-card .meta-row{display:flex; align-items:center; justify-content:space-between; font-size:12px;
  color:var(--ink-soft);}
.sec-card .meta-row .best{font-weight:700; color:var(--plum-deep); font-family:var(--mono);}

/* ============ QUIZ SETUP (per-section) ============ */
.setup-card{
  background:var(--panel); border:1px solid var(--line); border-radius:var(--radius-lg);
  padding:26px 24px; box-shadow:var(--shadow-sm);
}
.setup-card .back-link{
  display:inline-flex; align-items:center; gap:6px; font-size:13px; font-weight:600;
  color:var(--plum); cursor:pointer; margin-bottom:14px; background:none; border:none; padding:0;
}
.setup-card .back-link svg{width:15px; height:15px;}
.setup-card h2{font-family:var(--serif); font-size:22px; margin:0 0 4px;}
.setup-card .sub{color:var(--ink-soft); font-size:13.5px; margin:0 0 22px;}
.mode-grid{display:grid; grid-template-columns:1fr 1fr; gap:10px; margin-bottom:18px;}
@media (max-width:520px){.mode-grid{grid-template-columns:1fr;}}
.mode-opt{
  border:1.5px solid var(--line-strong); border-radius:var(--radius); padding:14px 15px;
  cursor:pointer; display:flex; gap:11px; align-items:flex-start; transition:all .15s ease;
  background:var(--panel);
}
.mode-opt:hover{border-color:var(--plum);}
.mode-opt.sel{border-color:var(--plum); background:var(--plum-tint);}
.mode-opt .ic{
  flex:none; width:34px; height:34px; border-radius:9px; background:var(--lav-tint);
  display:flex; align-items:center; justify-content:center; color:var(--lav);
}
.mode-opt.sel .ic{background:var(--plum); color:#fff;}
.mode-opt .ic svg{width:17px; height:17px;}
.mode-opt strong{display:block; font-size:13.5px; margin-bottom:2px;}
.mode-opt span{font-size:12px; color:var(--ink-soft); line-height:1.4;}
.setup-row{margin-bottom:18px;}
.setup-row label{display:block; font-size:12.5px; font-weight:700; color:var(--ink-soft);
  margin-bottom:8px; letter-spacing:.2px;}
.count-pills{display:flex; gap:8px; flex-wrap:wrap;}
.pill{
  padding:9px 15px; border-radius:20px; border:1.5px solid var(--line-strong); background:var(--panel);
  font-size:13px; font-weight:600; cursor:pointer; color:var(--ink-soft);
}
.pill.sel{background:var(--plum); border-color:var(--plum); color:#fff;}
.start-btn{
  width:100%; padding:15px; border-radius:14px; border:none; background:var(--plum);
  color:#fff; font-size:15px; font-weight:700; cursor:pointer; letter-spacing:.2px;
  display:flex; align-items:center; justify-content:center; gap:8px;
  transition:background .15s ease, transform .1s ease;
  box-shadow:0 4px 14px rgba(139,74,107,.3);
}
.start-btn:hover{background:var(--plum-deep);}
.start-btn:active{transform:scale(.99);}
.start-btn svg{width:17px; height:17px;}

/* ============ QUIZ RUN ============ */
.quiz-head{
  display:flex; align-items:center; gap:14px; margin-bottom:18px;
}
.quiz-head .qback{
  flex:none; width:36px; height:36px; border-radius:10px; border:1px solid var(--line-strong);
  background:var(--panel); cursor:pointer; display:flex; align-items:center; justify-content:center;
}
.quiz-head .qback svg{width:17px; height:17px; color:var(--ink-soft);}
.quiz-progress{flex:1; min-width:0;}
.quiz-progress .label-row{display:flex; justify-content:space-between; font-size:12px;
  margin-bottom:6px; color:var(--ink-soft);}
.quiz-progress .label-row b{color:var(--ink); font-family:var(--mono);}
.quiz-track{height:8px; border-radius:6px; background:var(--line); overflow:hidden;}
.quiz-fill{height:100%; background:linear-gradient(90deg, var(--plum), var(--lav));
  border-radius:6px; transition:width .35s ease;}
.quiz-stats-mini{
  flex:none; display:flex; gap:10px; font-family:var(--mono); font-size:12px;
}
.mini-stat{display:flex; align-items:center; gap:4px;}
.mini-stat.correct{color:var(--good-deep);}
.mini-stat.wrong{color:var(--bad-deep);}
.mini-stat svg{width:13px; height:13px;}
.q-card{
  background:var(--panel); border:1px solid var(--line); border-radius:var(--radius-lg);
  padding:26px 24px 22px; box-shadow:var(--shadow-sm); margin-bottom:16px;
  animation:cardIn .25s ease;
}
@keyframes cardIn{from{opacity:0; transform:translateY(6px);} to{opacity:1; transform:translateY(0);}}
.q-eyebrow{
  font-family:var(--mono); font-size:11px; color:var(--plum); font-weight:700;
  letter-spacing:.8px; text-transform:uppercase; margin-bottom:10px; display:flex; align-items:center;
  gap:8px;
}
.flag-btn{
  margin-left:auto; background:none; border:none; cursor:pointer; padding:4px;
  color:var(--muted); display:flex;
}
.flag-btn svg{width:17px; height:17px;}
.flag-btn.on{color:var(--gold);}
.q-text{
  font-family:var(--serif); font-size:18.5px; line-height:1.5; color:var(--ink); margin:0 0 20px;
  font-weight:500;
}
.opt-list{display:flex; flex-direction:column; gap:9px;}
.opt{
  display:flex; align-items:center; gap:13px; padding:13px 15px; border-radius:13px;
  border:1.5px solid var(--line-strong); background:var(--panel); cursor:pointer; text-align:left;
  transition:border-color .12s ease, background .12s ease, transform .08s ease;
  font-size:14.5px; color:var(--ink);
}
.opt:hover{border-color:var(--plum); background:var(--plum-tint);}
.opt:active{transform:scale(.995);}
.opt .letter{
  flex:none; width:28px; height:28px; border-radius:8px; background:var(--paper); border:1.5px solid var(--line-strong);
  display:flex; align-items:center; justify-content:center; font-weight:700; font-size:13px;
  font-family:var(--mono);
  color:var(--ink-soft);
}
.opt.correct{border-color:var(--good); background:var(--good-bg);}
.opt.correct .letter{background:var(--good); border-color:var(--good); color:#fff;}
.opt.wrong{border-color:var(--bad); background:var(--bad-bg);}
.opt.wrong .letter{background:var(--bad); border-color:var(--bad); color:#fff;}
.opt.disabled{cursor:default;}
.opt.faded{opacity:.5;}
.opt .mark-ic{margin-left:auto; flex:none; width:18px; height:18px;}
.explain-box{
  margin-top:16px; padding:14px 16px; border-radius:13px; font-size:13.5px; line-height:1.55;
  display:none; animation:fadeUp .25s ease;
}
@keyframes fadeUp{from{opacity:0; transform:translateY(4px);} to{opacity:1; transform:translateY(0);}}
.explain-box.show{display:block;}
.explain-box.ok{background:var(--good-bg); color:var(--good-deep); border:1px solid #C7E6D1;}
.explain-box.no{background:var(--bad-bg); color:var(--bad-deep); border:1px solid #F2CCCC;}
.explain-box .tag{
  display:inline-block; font-family:var(--mono); font-size:10.5px; font-weight:700;
  letter-spacing:.6px;
  text-transform:uppercase; margin-bottom:5px;
}
.quiz-foot{
  display:flex; align-items:center; justify-content:space-between; gap:10px;
  position:sticky; bottom:0; background:linear-gradient(0deg, var(--paper) 60%, transparent);
  padding:14px 2px 4px;
}
.nav-btn{
  padding:12px 22px; border-radius:12px; border:1.5px solid var(--line-strong); background:var(--panel);
  font-size:14px; font-weight:700; cursor:pointer; color:var(--ink-soft); display:flex;
  align-items:center; gap:7px;
}
.nav-btn:disabled{opacity:.4; cursor:not-allowed;}
.nav-btn.next{background:var(--plum); border-color:var(--plum); color:#fff; margin-left:auto;}
.nav-btn.next:hover{background:var(--plum-deep);}
.nav-btn svg{width:16px; height:16px;}

/* ============ RESULTS ============ */
.results-card{
  background:var(--panel); border:1px solid var(--line); border-radius:var(--radius-lg);
  padding:32px 26px; text-align:center; box-shadow:var(--shadow-sm);
}
.results-ring{
  width:150px; height:150px; margin:0 auto 18px; position:relative;
}
.results-ring svg{transform:rotate(-90deg);}
.results-ring .bg{stroke:var(--line);}
.results-ring .fg{stroke:var(--plum); stroke-linecap:round; transition:stroke-dashoffset 1s cubic-bezier(.4,0,.2,1);}
.results-ring .num{
  position:absolute; inset:0; display:flex; flex-direction:column; align-items:center;
  justify-content:center;
}
.results-ring .num b{font-family:var(--serif); font-size:34px; font-weight:700; color:var(--ink);}
.results-ring .num span{font-size:12px; color:var(--muted); font-family:var(--mono);}
.results-grade{
  font-family:var(--serif); font-size:20px; font-weight:600; margin:0 0 4px;
}
.results-grade.good{color:var(--good-deep);}
.results-grade.mid{color:#8A6218;}
.results-grade.low{color:var(--bad-deep);}
.results-sub{color:var(--ink-soft); font-size:13.5px; margin:0 0 26px;}
.results-actions{display:flex; gap:10px; justify-content:center; flex-wrap:wrap;
  margin-bottom:24px;}
.breakdown{text-align:left; margin-top:8px;}
.breakdown h4{font-size:12px; text-transform:uppercase; letter-spacing:.6px; color:var(--muted);
  margin:0 0 10px; font-family:var(--mono);}
.bd-row{margin-bottom:10px;}
.bd-top{display:flex; justify-content:space-between; font-size:13px; margin-bottom:5px;}
.bd-top .nm{font-weight:600;}
.bd-top .sc{font-family:var(--mono); color:var(--ink-soft);}
.bd-bar-track{height:6px; border-radius:5px; background:var(--paper); border:1px solid var(--line);
  overflow:hidden;}
.bd-bar-fill{height:100%; border-radius:5px; background:var(--good);}
.bd-bar-fill.mid{background:var(--gold);}
.bd-bar-fill.low{background:var(--bad);}

/* ============ FLASHCARD ============ */
.flash-wrap{display:flex; flex-direction:column; align-items:center; gap:18px;}
.flash-card{
  width:100%; max-width:560px; min-height:280px; perspective:1400px; cursor:pointer;
}
.flash-inner{
  position:relative; width:100%; height:100%; min-height:280px; transition:transform .5s cubic-bezier(.4,0,.2,1);
  transform-style:preserve-3d;
}
.flash-card.flipped .flash-inner{transform:rotateY(180deg);}
.flash-face{
  position:absolute; inset:0; backface-visibility:hidden; border-radius:var(--radius-lg);
  padding:28px 26px; display:flex; flex-direction:column; justify-content:center;
  box-shadow:var(--shadow); border:1px solid var(--line);
}
.flash-face.front{background:var(--panel);}
.flash-face.back{background:var(--plum-tint); transform:rotateY(180deg);}
.flash-face .cue{font-family:var(--mono); font-size:11px; text-transform:uppercase;
  letter-spacing:1px; color:var(--muted); margin-bottom:10px;}
.flash-face p{font-family:var(--serif); font-size:19px; line-height:1.5; margin:0;}
.flash-face .ans{color:var(--plum-deep); font-weight:600; margin-bottom:8px;}
.flash-nav{display:flex; align-items:center; gap:16px;}

/* ============ EMPTY / TOASTS ============ */
.toast-wrap{position:fixed; bottom:20px; left:50%; transform:translateX(-50%); z-index:200;
  display:flex; flex-direction:column; gap:8px; align-items:center;}
.toast{
  background:var(--ink); color:#fff; padding:10px 18px; border-radius:30px; font-size:13px;
  font-weight:600;
  box-shadow:var(--shadow-lg); animation:toastIn .25s ease;
  display:flex; align-items:center; gap:8px;
}
@keyframes toastIn{from{opacity:0; transform:translateY(10px);} to{opacity:1; transform:translateY(0);}}

/* ============ CONFETTI ============ */
.confetti-layer{position:fixed; inset:0; pointer-events:none; z-index:150; overflow:hidden;}
.confetti-piece{position:absolute; top:-20px; border-radius:2px; animation:confettiFall linear forwards;}
@keyframes confettiFall{
  to{transform:translateY(110vh) rotate(540deg); opacity:.2;}
}
.section-title-row{display:flex; align-items:baseline; justify-content:space-between; margin:26px 0 12px;}
.section-title-row h3{font-family:var(--serif); font-size:15px; margin:0; color:var(--ink-soft);
  font-weight:600;}
.empty-state{text-align:center; padding:50px 20px; color:var(--muted);}
.empty-state svg{width:44px; height:44px; margin-bottom:10px; opacity:.5;}
kbd{
  font-family:var(--mono); font-size:10.5px; background:var(--paper); border:1px solid var(--line-strong);
  border-radius:5px; padding:1px 6px; color:var(--ink-soft);
}
</style>
</head>
<body>
<div id="app"></div>
<div class="toast-wrap" id="toastWrap"></div>
<div class="confetti-layer" id="confettiLayer"></div>
<script src="data.js"></script>
<script src="app.js"></script>
</body>
</html>
