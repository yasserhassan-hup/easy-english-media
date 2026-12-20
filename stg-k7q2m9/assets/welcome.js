(function () {
'use strict';
function isAppRoute() { var h=location.hash||''; return /^#\//.test(h) && h!=='#/welcome'; }
var host = null, entered = false, exploring = false, homeGuard = null;
var COLORS = {1:'#0e7c86',2:'#0e7c86',3:'#0e7c86',4:'#0e7c86',5:'#f47220',
6:'#22a85c',7:'#805ad5',8:'#0e7c86',9:'#2696dc',10:'#12355b',11:'#12355b',12:'#c9930a'};
var AR = ['الصف الأول','الصف الثاني','الصف الثالث','الصف الرابع','الصف الخامس',
'الصف السادس','الصف السابع','الصف الثامن','الصف التاسع','الصف العاشر',
'الصف الحادي عشر','الصف الثاني عشر'];
var GROUPS = [
{from:1, to:4, color:'#0e7c86', icon:'🌱', ar:'الصفوف ١ – ٤', sub:'البداية الممتعة · A fun start'},
{from:5, to:8, color:'#805ad5', icon:'⛵', ar:'الصفوف ٥ – ٨', sub:'رحلة الفلج · The Falaj Journey'},
{from:9, to:12, color:'#c9930a', icon:'🏆', ar:'الصفوف ٩ – ١٢', sub:'نحو القمة · Towards the top'}
];
var KIDS =
'<svg class="w-kids" viewBox="0 0 520 240" role="img" aria-label="Boy and girl in Omani dress by the falaj">' +
'<path d="M0 196 Q90 168 190 190 T400 186 T520 194 V240 H0 Z" fill="#0e4a63"/>' +
'<path d="M0 214 Q110 192 230 210 T520 208 V240 H0 Z" fill="#0e7c86"/>' +
'<path class="w-flow" d="M-6 226 C90 208 180 234 280 220 S450 206 526 222" fill="none" stroke="#bfeef3" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 14"/>' +
'<g stroke="#0b5a63" stroke-width="6" fill="none" stroke-linecap="round">' +
'<path d="M52 198 q4-44-8-66"/><path d="M44 132 q-30-16-46-4 M44 132 q-6-30 12-42 M44 132 q26-20 44-10 M44 132 q30-2 40 16"/>' +
'<path d="M472 198 q-4-44 8-66"/><path d="M480 132 q30-16 46-4 M480 132 q6-30-12-42 M480 132 q-26-20-44-10 M480 132 q-30-2-40 16"/></g>' +
'<g><path d="M196 118 L182 200 h56 L224 118 Z" fill="#ffffff"/>' +
'<path d="M196 118 h28 l-4 82 h-20 Z" fill="#eef3f6"/>' +
'<circle cx="210" cy="96" r="21" fill="#b5794e"/>' +
'<path d="M188 92 a22 22 0 0 1 44 0 l-4-16 a24 14 0 0 0-36 0 Z" fill="#c9930a"/>' +
'<path d="M190 84 q20-12 40 0" stroke="#12355b" stroke-width="5" fill="none" stroke-linecap="round"/>' +
'<circle cx="203" cy="96" r="2.6" fill="#223"/><circle cx="217" cy="96" r="2.6" fill="#223"/>' +
'<path d="M203 106 q7 6 14 0" stroke="#223" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
'<path d="M194 128 q-22 14-26 34" stroke="#fff" stroke-width="13" fill="none" stroke-linecap="round"/>' +
'<path d="M226 128 q24-8 34-26" stroke="#fff" stroke-width="13" fill="none" stroke-linecap="round"/>' +
'<circle cx="262" cy="100" r="7" fill="#b5794e"/></g>' +
'<g><path d="M302 122 L284 200 h64 L330 122 Z" fill="#0e7c86"/>' +
'<path d="M302 122 h28 l6 78 h-40 Z" fill="#0a5f67" opacity=".55"/>' +
'<path d="M316 66 a26 30 0 0 1 26 30 l4 34 h-60 l4-34 a26 30 0 0 1 26-30Z" fill="#f2b705"/>' +
'<circle cx="316" cy="98" r="19" fill="#c98a5a"/>' +
'<path d="M297 92 a19 19 0 0 1 38 0 l-2-14 a20 12 0 0 0-34 0 Z" fill="#f2b705"/>' +
'<circle cx="310" cy="98" r="2.6" fill="#223"/><circle cx="323" cy="98" r="2.6" fill="#223"/>' +
'<path d="M309 108 q7 6 14 0" stroke="#223" stroke-width="2.6" fill="none" stroke-linecap="round"/>' +
'<path d="M300 134 q-22 8-30 26" stroke="#0e7c86" stroke-width="13" fill="none" stroke-linecap="round"/>' +
'<path d="M332 134 q20 12 24 30" stroke="#0e7c86" stroke-width="13" fill="none" stroke-linecap="round"/></g>' +
'<g><path d="M238 168 q22-12 44 0 v26 q-22-12-44 0 Z" fill="#fff"/>' +
'<path d="M260 160 v28" stroke="#d5e3e8" stroke-width="3"/>' +
'<path d="M244 172 q8-4 12-2 M244 180 q8-4 12-2 M266 170 q8-2 12 2 M266 178 q8-2 12 2" stroke="#0e7c86" stroke-width="2.6" fill="none" stroke-linecap="round"/></g>' +
'</svg>';
var CSS = [
':host{display:block;font-family:Rubik,system-ui,sans-serif;color:#16324a}',
'*{box-sizing:border-box}',
'.w-wrap{min-height:100%;background:linear-gradient(180deg,#e8f4f5,#f7fbfb 420px,#fff);padding:18px 16px 88px}',
'.w-card{max-width:980px;margin:0 auto}',
'.w-logo{display:block;width:min(340px,78vw);height:auto;margin:6px auto 4px;background:#fff;border-radius:18px;padding:8px 14px;box-shadow:0 10px 26px rgba(18,53,91,.12);direction:ltr}',
'.w-hero{position:relative;border-radius:28px;overflow:hidden;margin:14px 0 0;background:linear-gradient(150deg,#081a30,#12355b 52%,#0d4a63 82%,#0e7c86 135%);color:#fff;box-shadow:0 20px 44px rgba(10,34,64,.28);text-align:center;padding:34px 20px 0}',
'.w-hero::before{content:"";position:absolute;inset:0 0 auto 0;height:6px;background:linear-gradient(90deg,#c8102e 0 33.3%,#fff 33.3% 66.6%,#007a3d 66.6% 100%)}',
'.w-kicker{display:inline-block;background:#ffffff1c;border:1px solid #ffffff38;border-radius:999px;padding:6px 14px;font-weight:700;font-size:.92rem;color:#ffe9a8}',
'.w-hero h1{font-size:clamp(30px,5.6vw,50px);line-height:1.2;margin:16px 0 6px;font-weight:900}',
'.w-hero h1 .gold{color:#ffd84d}.w-hero h1 .aqua{color:#5fd3dd}',
'.w-ar{font-size:clamp(17px,3vw,22px);font-weight:800;color:#eafcff;margin:4px 0 2px}',
'.w-sub{color:#cfeef2;font-weight:600;font-size:clamp(14px,2.4vw,17px);margin:6px auto 4px;max-width:640px}',
'.w-kids{display:block;width:min(560px,94%);height:auto;margin:10px auto 0}',
'.w-flow{animation:w-flow 2.6s linear infinite}@keyframes w-flow{to{stroke-dashoffset:-32}}',
'.w-cta{display:flex;flex-wrap:wrap;gap:12px;justify-content:center;margin:24px 0 6px}',
'.w-btn{border:0;cursor:pointer;font:inherit;font-weight:900;border-radius:999px;padding:15px 30px;font-size:18px;min-height:56px;transition:transform .18s,box-shadow .18s}',
'.w-btn:focus-visible,.w-group:focus-visible,.w-grade:focus-visible{outline:3px solid #f2b705;outline-offset:2px}',
'.w-start{background:linear-gradient(180deg,#ffd84d,#f2b705);color:#3a2a00;box-shadow:0 14px 30px rgba(242,183,5,.4)}',
'.w-start:hover{transform:translateY(-3px)}',
'.w-ghost{background:#fff;color:#12355b;border:2px solid #d5e3e8;box-shadow:0 8px 20px rgba(18,53,91,.1)}',
'.w-ghost:hover{transform:translateY(-3px);border-color:#0e7c86}',
'.w-note{text-align:center;color:#55707f;font-weight:600;margin:14px 0 0}',
'.w-wrap1{background:linear-gradient(180deg,#0b2748,#12355b 46%,#0e4a63);padding-top:26px}',
'.w-step1{position:relative;margin:14px calc(50% - 50vw) -88px;padding:8px 18px 34px;text-align:center;color:#fff;background:radial-gradient(900px 480px at 85% -10%,#1b6f7d 0,transparent 60%),radial-gradient(700px 420px at 8% 0,#274b7a 0,transparent 55%),linear-gradient(180deg,#0b2748,#12355b 46%,#0e4a63);overflow:hidden}',
'.w-stars{position:absolute;inset:0;pointer-events:none;opacity:.98;filter:drop-shadow(0 0 7px rgba(255,216,77,.95));background-image:radial-gradient(3.6px 3.6px at 12% 18%,#ffd84d,transparent),radial-gradient(3px 3px at 32% 8%,#fff3c4,transparent),radial-gradient(3.6px 3.6px at 58% 14%,#ffd84d,transparent),radial-gradient(3px 3px at 78% 10%,#fff3c4,transparent),radial-gradient(3.6px 3.6px at 92% 24%,#ffd84d,transparent),radial-gradient(2.8px 2.8px at 44% 26%,#fff3c4,transparent)}',
'.w-step1>*{position:relative}',
'.w-step1 .w-kicker{margin-top:18px;border-color:rgba(242,183,5,.55);background:rgba(242,183,5,.08);color:#ffe9a8}',
'.w-step1 h1{font-size:clamp(34px,6vw,58px);line-height:1.25;margin:14px 0 6px;font-weight:900}',
'.w-step1 h1 .gold{color:#f2b705}',
'.w-step1 .w-sub{color:#d7e9f2;font-size:clamp(16px,2.4vw,20px);line-height:1.9;font-weight:600}',
'.w-arch{max-width:760px;margin:26px auto 0;padding:14px 14px 0;border:2px solid rgba(242,183,5,.65);border-bottom:none;border-radius:240px 240px 0 0;background:linear-gradient(180deg,rgba(255,255,255,.10),rgba(255,255,255,.03));box-shadow:0 -12px 44px rgba(242,183,5,.14) inset}',
'.w-arch .w-kids{width:100%;margin:0}',
'.w-step1 .w-cta{max-width:760px;margin:0 auto;background:linear-gradient(180deg,#0e4a63,#0b3a4f);border:2px solid rgba(242,183,5,.65);border-top:none;border-radius:0 0 28px 28px;padding:22px 18px 26px;display:block}',
'.w-step1 .w-start{display:block;width:min(440px,100%);margin:auto;padding:18px;border-radius:18px;background:linear-gradient(180deg,#ffd34d,#f2b705);color:#12355b;font-size:clamp(20px,3vw,24px);box-shadow:0 14px 30px rgba(242,183,5,.35)}',
'.w-step1 .w-ghost{display:block;margin:14px auto 0;background:none;border:none;box-shadow:none;color:#bfeef3;font-size:16px;text-decoration:underline;text-underline-offset:5px;padding:8px 14px;min-height:44px}',
'.w-chips{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin:26px auto 0;max-width:820px}',
'.w-chip{padding:10px 18px;border-radius:999px;background:rgba(255,255,255,.09);border:1px solid rgba(255,255,255,.18);font-weight:700;font-size:15px}',
'.w-foot{margin:26px 0 0;color:#9fc3d4;font-size:14px;font-weight:600}',
'@media(max-width:560px){.w-arch{border-radius:150px 150px 0 0;padding:10px 8px 0}.w-step1 .w-cta{padding:18px 14px 22px}}',
'.w-title{text-align:center;color:#12355b;font-size:clamp(26px,4.6vw,40px);font-weight:900;margin:26px 0 4px}',
'.w-title-sub{text-align:center;color:#55707f;font-weight:700;margin:0 0 20px}',
'.w-groups{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;max-width:980px;margin:0 auto}',
'.w-group{position:relative;cursor:pointer;font:inherit;text-align:center;background:linear-gradient(180deg,#fff,#f4fafa);border:3px solid #e1edf0;border-radius:26px;padding:28px 14px 22px;box-shadow:0 14px 30px rgba(18,53,91,.12);transition:transform .2s,box-shadow .2s,border-color .2s;overflow:hidden;animation:w-rise .55s both}',
'.w-group::before{content:"";position:absolute;inset:0 0 auto 0;height:8px;background:linear-gradient(90deg,var(--gc),#f2b705)}',
'.w-group:nth-child(2){animation-delay:.08s}.w-group:nth-child(3){animation-delay:.16s}',
'@keyframes w-rise{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:none}}',
'.w-group:hover{transform:translateY(-6px);box-shadow:0 24px 44px rgba(18,53,91,.18);border-color:var(--gc)}',
'.w-group[aria-expanded="true"]{border-color:var(--gc);box-shadow:0 24px 44px rgba(18,53,91,.2)}',
'.w-group .ic{font-size:54px;line-height:1.15;display:block}',
'.w-group .range{display:block;font-size:clamp(22px,3.4vw,30px);font-weight:900;color:#12355b;margin-top:6px;direction:ltr}',
'.w-group .ar{display:block;font-size:17px;font-weight:800;color:var(--gc);margin-top:2px}',
'.w-group .sub{display:block;font-size:13.5px;font-weight:700;color:#55707f;margin-top:8px}',
'.w-grades{display:none;grid-template-columns:repeat(4,1fr);gap:14px;max-width:980px;margin:18px auto 0}',
'.w-grades.open{display:grid;animation:w-rise .4s both}',
'.w-grade{cursor:pointer;font:inherit;text-align:center;background:#fff;border:3px solid var(--gc);border-radius:22px;padding:18px 8px 14px;box-shadow:0 12px 26px rgba(18,53,91,.12);transition:transform .18s,box-shadow .18s}',
'.w-grade:hover{transform:translateY(-5px);box-shadow:0 20px 38px rgba(18,53,91,.18)}',
'.w-grade .num{display:flex;align-items:center;justify-content:center;width:58px;height:58px;margin:0 auto;border-radius:50% 50% 50% 14px;background:var(--gc);color:#fff;font-size:27px;font-weight:900}',
'.w-grade .g{display:block;font-weight:900;color:#12355b;margin-top:9px;font-size:16px;direction:ltr}',
'.w-grade .a{display:block;font-weight:700;color:#55707f;font-size:14px;margin-top:1px}',
'.w-search{position:fixed;left:14px;bottom:14px;z-index:2147483647;background:linear-gradient(135deg,#12355b,#0e7c86);color:#fff;border:2px solid #f2b705;border-radius:999px;padding:10px 18px;font:inherit;font-weight:800;font-size:15px;cursor:pointer;box-shadow:0 8px 22px rgba(10,34,64,.35)}',
'.w-search:hover{transform:translateY(-2px)}',
'.w-search:focus-visible{outline:3px solid #f2b705;outline-offset:2px}',
'@media(max-width:640px){.w-search{padding:9px 14px;font-size:14px}}',
'.w-back{display:block;margin:26px auto 0;background:none;border:0;cursor:pointer;font:inherit;font-weight:800;color:#0e7c86;padding:10px 16px;min-height:44px}',
'@media(max-width:720px){.w-groups{grid-template-columns:1fr}.w-grades{grid-template-columns:repeat(2,1fr)}.w-hero{padding-top:28px}}',
'.w-hub{display:grid;grid-template-columns:repeat(2,1fr);gap:18px;max-width:860px;margin:0 auto}',
'.w-hub .w-group{padding:38px 16px 30px}',
'.w-hub .ic{font-size:72px}',
'.w-nav{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:center;margin:18px auto 6px;max-width:860px}',
'.w-nav button{cursor:pointer;font:inherit;font-weight:900;border-radius:999px;padding:11px 22px;min-height:48px;background:#12355b;color:#fff;border:2px solid #f2b705;box-shadow:0 8px 20px rgba(18,53,91,.18)}',
'.w-nav button:disabled{opacity:.35;cursor:default;box-shadow:none}',
'.w-crumb{text-align:center;color:#55707f;font-weight:800;margin:8px 0 0}',
'.w-page{max-width:860px;margin:0 auto}',
'.w-govs{display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:10px}',
'.w-gov{cursor:pointer;font:inherit;font-weight:900;color:#12355b;background:#e6f4f3;border:3px solid #0e7c86;border-radius:16px;padding:16px 6px;min-height:60px;font-size:17px}',
'.w-gov.sel{background:#0e7c86;color:#fff}.w-gov.done{border-color:#f2b705}',
'.w-gov small{display:block;font-size:13px;font-weight:700;opacity:.85;margin-top:2px}',
'.w-govcard .fact{font-weight:700;line-height:1.8;text-align:left}',
'.w-govcard{margin-top:16px;border:3px solid #f2b705;border-radius:20px;padding:18px;background:#fffdf4;text-align:right}',
'.w-govcard h3{margin:0 0 8px;color:#12355b;font-size:22px}',
'.w-chip2{display:inline-block;background:#0e7c86;color:#fff;border-radius:999px;padding:4px 14px;margin:3px;font-weight:700}',
'.w-opt{cursor:pointer;font:inherit;font-weight:800;background:#fff;border:3px solid #12355b;border-radius:12px;padding:11px 18px;margin:4px;min-height:50px}',
'.w-opt.right{background:#1a8f4a;color:#fff;border-color:#1a8f4a}.w-opt.wrong{background:#c0392b;color:#fff;border-color:#c0392b}',
'.w-points{text-align:center;font-weight:900;color:#12355b;background:#fff;border:3px solid #f2b705;border-radius:16px;padding:12px;margin:0 auto 16px;max-width:860px}',
'.w-write{width:100%;min-height:96px;font:inherit;font-size:18px;padding:14px;border:3px solid #0e7c86;border-radius:16px;direction:ltr;text-align:left}',
'.w-ex{cursor:pointer;font:inherit;background:#fff;border:2px dashed #f2b705;border-radius:999px;padding:9px 16px;margin:4px;direction:ltr}',
'.w-hint{background:#fff8e1;border-inline-start:6px solid #f2b705;border-radius:10px;padding:11px 14px;margin:9px 0;font-weight:700;text-align:right}',
'.w-hint.good{background:#e6f7ec;border-inline-start-color:#1a8f4a}',
'@media(max-width:560px){.w-hub{grid-template-columns:1fr}.w-hub .w-group{padding:26px 12px 20px}.w-hub .ic{font-size:56px}}',
'.w-enjoy{max-width:860px;margin:18px auto 0;background:linear-gradient(135deg,#12355b,#0e7c86);color:#fff;border:3px solid #f2b705;border-radius:26px;padding:20px;text-align:center;box-shadow:0 16px 36px rgba(18,53,91,.22)}',
'.w-enjoy h2{margin:0;font-size:clamp(26px,4.6vw,40px);font-weight:900;direction:ltr}',
'.w-enjoy .ar2{font-size:20px;font-weight:900;color:#ffd84d;margin:2px 0 6px}',
'.w-enjoy p{margin:4px auto;color:#eafcff;font-weight:700;line-height:1.8}',
'.w-hud{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin:14px 0 4px}',
'.w-pill{background:#fff;color:#12355b;border-radius:999px;padding:9px 16px;font-weight:900}',
'.w-wotd{background:rgba(255,255,255,.14);border:2px dashed #ffd84d;border-radius:20px;padding:14px;margin:14px auto 4px;max-width:640px}',
'.w-wotd .ww{font-size:clamp(32px,6vw,44px);font-weight:900;direction:ltr;color:#ffd84d;line-height:1.2}',
'.w-wotd .ex{direction:ltr;font-size:18px}',
'.w-mission{max-width:860px;margin:16px auto 0;background:#fff;border:3px solid #e1edf0;border-radius:22px;overflow:hidden;text-align:right}',
'.w-mission>button{width:100%;border:0;background:#fff8e1;padding:16px;font:inherit;font-weight:900;color:#12355b;cursor:pointer;text-align:right}',
'.w-mission .body{display:none;padding:16px}.w-mission.open .body{display:block}',
'.w-mission .word{font-size:30px;font-weight:900;direction:ltr;color:#0e7c86}',
'.w-fun{margin-top:14px}.w-fun>button{direction:ltr;text-align:left}.w-fun .ar3{display:block;direction:rtl;text-align:right;color:#0e7c86;font-size:15px}'+
'.w-fun select,.w-fun input{font:inherit;font-weight:800;padding:10px;border:3px solid #0e7c86;border-radius:12px;margin:4px}.w-fun canvas{max-width:100%;height:auto;border:3px solid #f2b705;border-radius:14px}',
'.w-hub{grid-template-columns:repeat(6,1fr);max-width:1040px}.w-hub .w-group{grid-column:span 2;padding:34px 16px 28px;border-radius:34px;background:linear-gradient(160deg,#fff 55%,#eef8f8)}'+
'.w-hub .w-group:nth-child(4){grid-column:2/span 2;animation-delay:.24s}.w-hub .w-group:nth-child(5){grid-column:4/span 2;animation-delay:.32s;border-color:#f2b705;background:linear-gradient(160deg,#fffdf2,#e8f7f5)}'+
'.w-hub .ic{width:98px;height:98px;margin:0 auto;display:grid;place-items:center;font-size:58px;border-radius:34% 66% 62% 38%/42% 38% 62% 58%;background:radial-gradient(circle at 30% 25%,#fff9,var(--gc) 58%);box-shadow:0 16px 30px #12355b2e,inset 0 -8px 16px #0002;animation:w-float 3.6s ease-in-out infinite}'+
'.w-hub .w-group:nth-child(2) .ic{animation-delay:.5s}.w-hub .w-group:nth-child(3) .ic{animation-delay:1s}.w-hub .w-group:nth-child(4) .ic{animation-delay:1.5s}.w-hub .w-group:nth-child(5) .ic{animation-delay:2s}'+
'@keyframes w-float{0%,100%{transform:translateY(0) rotate(-1deg)}50%{transform:translateY(-7px) rotate(1.5deg)}}'+
'.w-hub .w-group:hover{transform:translateY(-9px) scale(1.02)}.w-hub .w-group:active{transform:scale(.97)}.w-hub .w-group:hover .ic{animation-duration:1.2s}'+
'.w-pagein{animation:w-pagein .45s cubic-bezier(.2,.9,.3,1) both}@keyframes w-pagein{from{opacity:0;transform:translateY(18px) scale(.99)}to{opacity:1;transform:none}}'+
'.w-nav button{transition:transform .18s,box-shadow .18s}.w-nav button:not(:disabled):hover{transform:translateY(-3px)}.w-nav button:not(:disabled):active{transform:scale(.96)}'+
'@media(max-width:720px){.w-hub{grid-template-columns:repeat(2,1fr)}.w-hub .w-group,.w-hub .w-group:nth-child(4){grid-column:auto}.w-hub .w-group:nth-child(5){grid-column:span 2}}'+
'@media(max-width:560px){.w-hub{grid-template-columns:repeat(2,1fr);gap:12px}.w-hub .w-group{padding:22px 8px 18px}.w-hub .ic{width:68px;height:68px;font-size:40px}.w-hub .range{font-size:19px}.w-hub .ar{font-size:15px}.w-hub .sub{font-size:12px}}',

'.w-main2{grid-template-columns:repeat(2,1fr);max-width:880px}.w-main2 .w-group{grid-column:auto;padding:46px 18px 36px}'+
'.w-main2 .w-group:nth-child(2){border-color:#f2b705;background:linear-gradient(160deg,#fffdf2,#e8f7f5)}'+
'.w-explore{grid-template-columns:repeat(2,1fr);max-width:880px}.w-explore .w-group{grid-column:auto}'+
'.w-explore .w-group:nth-child(4){grid-column:auto;border-color:#f2b705;background:linear-gradient(160deg,#fffdf2,#e8f7f5)}'+
'@media(prefers-reduced-motion:reduce){.w-group,.w-grades.open,.w-flow,.w-hub .ic,.w-pagein{animation:none!important;transition:none!important}}'
].join('\n');
function lastLesson() {
try {
var last = JSON.parse(localStorage.getItem('eh:last') || 'null');
if (last && /^#\//.test(last.hash || '')) return last;
} catch (e) {}
return null;
}
function enterApp(hash) {
entered = true;
if (homeGuard) { homeGuard.disconnect(); homeGuard = null; }
if (host) { host.remove(); host = null; }
var home = document.getElementById('ee-home');
if (home) home.remove();
document.documentElement.style.overflow = '';
addBackButton();
if (location.hash !== hash) location.hash = hash;
}
function addBackButton() {
var b = document.getElementById('ee-home-back');
if (!b) {
b = document.createElement('button');
b.id = 'ee-home-back'; b.type = 'button';
b.textContent = '⌂ الرئيسية · Home';
b.style.cssText = 'position:fixed;bottom:14px;inset-inline-end:14px;z-index:9998;background:#12355b;color:#fff;border:2px solid #f2b705;border-radius:999px;padding:9px 16px;font-weight:700;cursor:pointer;box-shadow:0 8px 22px rgba(0,0,0,.25)';
document.body.appendChild(b);
}
b.onclick = function () {
history.pushState(null, '', location.pathname + location.search);
entered = false;
showWelcome(2);
};
}
function groupGrades(g) {
var html = '';
for (var n = g.from; n <= g.to; n++) {
html += '<button type="button" class="w-grade" data-grade="' + n + '" style="--gc:' + COLORS[n] + '"' +
' aria-label="Grade ' + n + ' ' + AR[n - 1] + '">' +
'<span class="num">' + n + '</span><span class="g">Grade ' + n + '</span>' +
'<span class="a" lang="ar">' + AR[n - 1] + '</span></button>';
}
return html;
}
var GOVS=[
['مسقط','Muscat','capital = عاصمة|sea = بحر|port = ميناء|market = سوق|museum = متحف','Sultan Qaboos Grand Mosque, Muttrah Corniche, Royal Opera House, National Museum','Muscat is the ______ of Oman.','capital|desert|mountain',0,'Muscat','Muscat is the capital and largest city of Oman. Old Muscat has a famous corniche, a busy souq and two old forts by the sea.','Which place in Muscat is by the sea?','Muttrah Corniche|Jabal Akhdar|Wahiba Sands',0],
['ظفار','Dhofar','rain = مطر|green = أخضر|camel = جمل|frankincense = لبان|beach = شاطئ','Salalah, Al Mughsail Beach, Frankincense trees, Wadi Darbat','Salalah is famous for ______ in summer (Khareef).','snow|rain and green hills|ice',1,'Salalah','In summer, the Khareef rains make Dhofar green and cool. Salalah is famous for frankincense trees and beautiful beaches.','Dhofar is famous for ______ trees.','frankincense|pine|apple',0],
['مسندم','Musandam','fjord = خليج ضيق|boat = قارب|dolphin = دلفين|island = جزيرة|cliff = جرف','Khasab, Telegraph Island, fjords, Kumzar','In Musandam, you can see ______ in the sea.','dolphins|penguins|bears',0,'Khasab','Musandam is in the far north of Oman. Its deep fjords and high cliffs look like mountains rising from the sea, and boats take visitors to see dolphins.','What is the main town of Musandam?','Salalah|Khasab|Nizwa',1],
['البريمي','Al Buraimi','oasis = واحة|fort = حصن|date palm = نخلة تمر|border = حدود|spring = عين ماء','Al Buraimi Oasis, Al Hillah Fort, Al Khadra Fort','An oasis has water and ______ trees.','pine|palm|apple',1,'Al Buraimi','Al Buraimi is an oasis town near the border with the Emirates. Palm groves, old forts and water channels show how people lived in the desert.','Al Buraimi is near the border with ______.','Yemen|the Emirates|Qatar',1],
['الداخلية','Ad Dakhiliyah','mountain = جبل|castle = قلعة|falaj = فلج|rose = وردة|pomegranate = رمان','Nizwa Fort, Jabal Akhdar, Bahla Fort, Jabrin Castle','Nizwa is famous for its old ______.','fort|airport|beach',0,'Nizwa','Ad Dakhiliyah is the heart of old Oman. Nizwa was a capital long ago, and Jabal Akhdar, the Green Mountain, grows roses and pomegranates.','Jabal Akhdar means the ______ Mountain.','Red|Green|White',1],
['شمال الباطنة','North Al Batinah','farm = مزرعة|fish = سمك|coast = ساحل|ship = سفينة|date = تمر','Sohar, Sohar Fort, farms and beaches, Shinas','Sohar is a city on the ______.','coast|desert only|snow',0,'Sohar','North Al Batinah is a green farming coast. Sohar was a famous trading port long ago, and its fort stands near the sea.','Sohar was famous long ago for ______.','trade by sea|skiing|gold mines',0],
['جنوب الباطنة','South Al Batinah','hot spring = عين حارة|wadi = وادي|village = قرية|castle = قلعة|beach = شاطئ','Rustaq, Al Hazm Castle, Ain Al Kasfah, Nakhal Fort','Ain Al Kasfah is a hot ______.','spring|mountain|market',0,'Rustaq','South Al Batinah has castles, wadis and hot springs between the mountains and the sea. Rustaq and Nakhal were important towns in Omani history.','Which castle is in South Al Batinah?','Al Hazm Castle|Bahla Fort|Jabrin Castle',0],
['جنوب الشرقية','South Ash Sharqiyah','turtle = سلحفاة|sand = رمل|island = جزيرة|dhow = سفينة خشبية|sea = بحر','Sur, Ras Al Jinz turtles, Masirah Island, Wadi Shab','At Ras Al Jinz, ______ come to the beach.','turtles|lions|wolves',0,'Sur','Sur is famous for building wooden dhows. At Ras Al Jinz, green turtles come onto the beach at night to lay their eggs.','Sur is famous for building ______.','wooden dhows|planes|trains',0],
['شمال الشرقية','North Ash Sharqiyah','desert = صحراء|dune = كثيب رملي|pool = بركة|camel = جمل|star = نجمة','Wahiba Sands, Wadi Bani Khalid, Ibra, Bidiyah','Wahiba Sands has big sand ______.','dunes|lakes|forests',0,'Ibra','North Ash Sharqiyah has the golden dunes of Wahiba Sands and the clear green pools of Wadi Bani Khalid. Ibra is one of its oldest towns.','Wadi Bani Khalid has clear ______ pools.','green|frozen|salty',0],
['الظاهرة','Ad Dhahirah','heritage = تراث|tower = برج|valley = وادي|tomb = قبر قديم|history = تاريخ','Ibri, Bat tombs, old towers, Yanqul','Bat is famous for very old ______.','tombs|towers of glass|trains',0,'Ibri','Ad Dhahirah is a land of history. The tombs of Bat are thousands of years old and are protected as a World Heritage site.','The Bat tombs are ______ years old.','ten|thousands of|fifty',1],
['الوسطى','Al Wusta','empty = خالٍ|gazelle = غزال|rock garden = حديقة صخرية|oryx = مها|port = ميناء','Duqm, Al Huqf, Arabian Oryx Sanctuary, Rock Garden','The Arabian ______ lives in Al Wusta.','oryx|elephant|tiger',0,'Haima','Al Wusta is the largest and emptiest governorate. Duqm has a big new port, and the rare Arabian oryx lives in its wide desert.','Duqm is famous for its big new ______.','port|airport city|ski park',0]
];
var VERBS={go:'goes',play:'plays',like:'likes',watch:'watches',read:'reads',write:'writes',run:'runs',eat:'eats',drink:'drinks',live:'lives',study:'studies',speak:'speaks',swim:'swims',visit:'visits',love:'loves',need:'needs',want:'wants',work:'works',teach:'teaches',fly:'flies',wash:'washes',fix:'fixes',try:'tries',carry:'carries',sing:'sings',dance:'dances',cook:'cooks',help:'helps'};
function omanState(){ try{var o=JSON.parse(localStorage.getItem('ee:oman')||'{}');return (o&&typeof o==='object'&&!Array.isArray(o))?o:{};}catch(e){return{};} }
function omanSave(s){ try{localStorage.setItem('ee:oman',JSON.stringify(s));}catch(e){} }
function checkSentence(s){
var hints=[],t=s.trim();
if(!t)return['اكتب جملة أولاً ثم اضغط «افحص جملتي».'];
if(!/^[A-Z]/.test(t))hints.push('🔠 ابدأ الجملة بحرف كبير (Capital letter). مثال: <span dir="ltr">The sun is hot.</span>');
if(!/[.!?]$/.test(t))hints.push('⏺️ أنهِ الجملة بنقطة أو علامة مناسبة (. أو ! أو ?).');
if(/ {2,}/.test(s))hints.push('↔️ توجد مسافات زائدة بين الكلمات؛ اجعلها مسافة واحدة.');
if(/(^| )i( |$|[.,!?])/.test(t))hints.push('🙋 كلمة <b dir="ltr">I</b> (أنا) تُكتب دائمًا بحرف كبير.');
var m=t.match(/\b(he|she|it)\s+([a-z]+)\b/i);
if(m&&VERBS[m[2].toLowerCase()]&&m[2].toLowerCase()!==VERBS[m[2].toLowerCase()])
hints.push('⚙️ مع <b dir="ltr">he / she / it</b> نضيف <b dir="ltr">-s</b> أو <b dir="ltr">-es</b> للفعل: <span dir="ltr">he '+m[2].toLowerCase()+' → he '+VERBS[m[2].toLowerCase()]+'</span>. جرّب تعديلها بنفسك!');
var m2=t.match(/\b(they|we|you)\s+([a-z]+(?:s|es))\b/i);
if(m2&&Object.keys(VERBS).some(function(v){return VERBS[v]===m2[2].toLowerCase();}))
hints.push('⚙️ مع <b dir="ltr">they / we / you</b> يبقى الفعل بدون <b dir="ltr">-s</b>. راجع الفعل في جملتك وحاول إصلاحه.');
var pn=t.match(/\b(oman|muscat|salalah|nizwa|sohar|sur|duqm)\b/);
if(pn)hints.push('📍 أسماء الأماكن تبدأ بحرف كبير: <span dir="ltr">'+pn[1].charAt(0).toUpperCase()+pn[1].slice(1)+'</span>.');
if(/\b(\w+)\s+\1\b/i.test(t))hints.push('🔁 توجد كلمة مكررة مرتين متتاليتين؛ احذف واحدة.');
var low=' '+t.toLowerCase()+' ';
if(/\ba\s+[aeiou]/.test(low)&&!/\ba\s+(uni|use|one|eu)/.test(low))hints.push('🍎 قبل صوت متحرك نستخدم <b dir="ltr">an</b> غالباً: <span dir="ltr">an apple</span>. أصلحها بنفسك.');
if(/\ban\s+[bcdfghjklmnpqrstvwxyz]/.test(low)&&!/\ban\s+(hour|honest)/.test(low))hints.push('🍎 قبل صوت ساكن نستخدم <b dir="ltr">a</b> غالباً: <span dir="ltr">a book</span>. راجعها.');
if(/\b(i\s+(is|are)|he\s+are|she\s+are|it\s+are|they\s+is|we\s+is|you\s+is)\b/.test(low))hints.push('🧩 راجع <b dir="ltr">be</b>: <span dir="ltr">I am · he/she/it is · they/we/you are</span>. أيّها يناسب فاعلك؟');
if(/\b(he|she|it)\s+don't\b/.test(low))hints.push('⚙️ مع <b dir="ltr">he/she/it</b> نستخدم <b dir="ltr">doesn\'t</b> لا <b dir="ltr">don\'t</b>.');
if(/\b(doesn't|does not|didn't|did not)\s+\w+(s|es)\b/.test(low))hints.push('⚙️ بعد <b dir="ltr">doesn\'t/didn\'t</b> الفعل بدون <b dir="ltr">-s</b>. أصلحه بنفسك.');
if(/\b(can|could|will|must|should)\s+to\s+\w+/.test(low))hints.push('⚙️ بعد <b dir="ltr">can/will/must/should</b> الفعل مباشرة دون <b dir="ltr">to</b>.');
if(/\bmore\s+(bigger|smaller|faster|taller|happier|easier|better|worse)\b/.test(low))hints.push('📏 لا تجمع <b dir="ltr">more</b> مع <b dir="ltr">-er/better</b>؛ اختر واحدة.');
var SPELL={alot:'a lot',recieve:'receive',adress:'address',seperate:'separate',definately:'definitely',enviroment:'environment',goverment:'government',wich:'which',becouse:'because',freind:'friend'};
Object.keys(SPELL).forEach(function(w){if(low.indexOf(' '+w+' ')>=0||low.indexOf(' '+w+'.')>=0)hints.push('✏️ قارن <b dir="ltr">'+w+'</b> بالصحيحة <b dir="ltr">'+SPELL[w]+'</b> وعدّلها بنفسك.');});
if(/\byesterday\b/.test(low)&&Object.keys(VERBS).some(function(v){return low.indexOf(' '+v+' ')>=0||low.indexOf(' '+VERBS[v]+' ')>=0;}))hints.push('🕰️ <b dir="ltr">yesterday</b> ماضٍ؛ هل فعلُك في الماضي؟');
if(/^(what|where|when|why|how|who)\s+(you|he|she|it|they|we)\s+\w+\?$/i.test(t))hints.push('❓ السؤال يحتاج مساعداً قبل الفاعل: <span dir="ltr">do/does/is/are</span>. أين تضيفه؟');
var toks=low.replace(/[^a-z' ]/g,' ').split(/\s+/).filter(Boolean);
if(toks.length>=3&&!toks.some(function(w){return VERBS[w]||Object.keys(VERBS).some(function(v){return VERBS[v]===w;})||['am','is','are','was','were','can','could','will','must','should','has','have','had','do','does','did'].indexOf(w)>=0;}))hints.push('🧩 هل في جملتك فعل؟ أضف فعلاً مثل <span dir="ltr">is/are/like/go</span> بصياغتك.');
if(hints.length>3){var extra=hints.length-3;hints=hints.slice(0,3);hints.push('🧩 بداية جميلة! أصلح هذه أولاً، وبقي '+extra+' تلميح لفحصك القادم — خطوة خطوة.');}
else if(!hints.length)hints.push('✅ جملة سليمة من الأخطاء البسيطة التي أفحصها. أحسنت!');
var GOALS={adjective:'أضف صفة مثل <span dir="ltr">beautiful/big/happy</span>',because:'أضف سبباً بـ <span dir="ltr">because</span>',connector:'اربط بـ <span dir="ltr">First/Then/Finally</span>',place:'أضف مكاناً أو وقتاً مثل <span dir="ltr">in Muscat/every day</span>'};
hints.push('🌟 هدف تحسينك: '+(GOALS[window.__eeWGoal]||GOALS.adjective)+' — بصياغتك أنت، لن أكتب بدلاً منك.');
return hints;
}
function showWelcome(step) {
if (host || isAppRoute()) return;
exploring = false;
host = document.createElement('div');
host.id = 'ee-welcome';
host.style.cssText = 'position:fixed;inset:0;z-index:2147483000;overflow-y:auto;background:#f4f8fa';
document.body.appendChild(host);
document.documentElement.style.overflow = 'hidden';
var hideHome = function () {
var home = document.getElementById('ee-home');
if (home && !exploring) home.style.display = 'none';
};
hideHome();
if (!homeGuard && 'MutationObserver' in window) {
homeGuard = new MutationObserver(hideHome);
homeGuard.observe(document.body, { childList: true });
}
var root = host.attachShadow({ mode: 'open' });
var last = lastLesson();
var continueBtn = last
? '<button type="button" class="w-btn w-ghost w-continue">▶ أكمل من حيث توقفت · Continue</button>' : '';
var groups = GROUPS.map(function (g, i) {
return '<button type="button" class="w-group" data-group="' + i + '" style="--gc:' + g.color + '"' +
' aria-expanded="false" aria-label="Grades ' + g.from + ' to ' + g.to + '">' +
'<span class="ic" aria-hidden="true">' + g.icon + '</span>' +
'<span class="range">Grades ' + g.from + '–' + g.to + '</span>' +
'<span class="ar" lang="ar">' + g.ar + '</span>' +
'<span class="sub">' + g.sub + '</span></button>';
}).join('');
var panels = GROUPS.map(function (g, i) {
return '<div class="w-grades" id="wGrades' + i + '">' + groupGrades(g) + '</div>';
}).join('');
root.innerHTML =
'<style>' + CSS + '</style>' +
'<div class="w-wrap" dir="rtl" lang="ar"><div class="w-card">' +
'<img class="w-logo" src="./assets/logo-horizontal.svg" alt="Easy English with Yasser Hassan" width="340" height="136">' +
'<section id="wStep1" class="w-step1"' + (step === 2 ? ' hidden' : '') + '>' +
'<div class="w-stars" aria-hidden="true"></div>' +
'<span class="w-kicker">🇴🇲 منصة الإنجليزية لطلاب سلطنة عمان · الصفوف 1 – 12</span>' +
'<h1>أهلاً بكم في <span class="gold">رحلة الفلج!</span></h1>' +
'<p class="w-sub">تعلّم الإنجليزية خطوة خطوة على ضفاف الفلج: شرح واضح، تدريبات ممتعة، ونقاط وشارات في رحلتك كل يوم.</p>' +
'<div class="w-arch">' + KIDS + '</div>' +
'<div class="w-cta">' +
'<button type="button" class="w-btn w-start" id="wStart">ابدأ التعلّم الآن · Start Learning ←</button>' +
continueBtn +
'</div>' +
'<div class="w-chips"><span class="w-chip">🎧 Listen · اسمع</span><span class="w-chip">✏️ Practise · تدرّب</span><span class="w-chip">🏆 Test · اختبر نفسك</span><span class="w-chip">🧭 My Journey · رحلتي</span></div>' +
'<p class="w-foot">Easy English with Yasser Hassan · تعليم أوضح… وتعلّم أمتع</p>' +
'</section>' +
'<section id="wStep2"' + (step === 2 ? '' : ' hidden') + '>' +
'<div class="w-nav" role="navigation" aria-label="التنقل بين الصفحات">' +
'<button type="button" id="wNavBack">Back · رجوع →</button>' +
'<button type="button" id="wNavHome">⌂ Home · الرئيسية</button>' +
'<button type="button" id="wNavFwd">← Forward · تقدّم</button>' +
'</div>' +
'<p class="w-crumb" id="wCrumb">الرئيسية</p>' +
'<div id="wPageHub">' +
'<h2 class="w-title" dir="ltr">What do you want to do today?</h2>' +
'<p class="w-title-sub">ابدأ بصفك في البداية، أو استكشف واستمتع بباقي الأيقونات</p>' +
'<div class="w-hub w-main2">' +
'<button type="button" class="w-group" data-page="grades" style="--gc:#0e7c86"><span class="ic">🎓</span><span class="range">Choose Your Grade</span><span class="ar" lang="ar">اختر صفك</span><span class="sub">الصفوف ١ – ١٢ · دروسك وفصولك</span></button>' +
'<button type="button" class="w-group" data-page="explore" style="--gc:#e08a00"><span class="ic">🌟</span><span class="range">Explore &amp; Enjoy</span><span class="ar" lang="ar">استكشف واستمتع</span><span class="sub">رحلتي · خريطة عمان · مساعد الكتابة · استمتع بالتعلّم</span></button>' +
'</div>' +
'</div>' +
'<div id="wPageExplore" class="w-page" hidden>' +
'<h2 class="w-title" dir="ltr">Explore &amp; Enjoy 🌟</h2>' +
'<p class="w-title-sub">استكشف واستمتع · اضغط أي أيقونة لتفتح صفحتها</p>' +
'<div class="w-hub w-explore">' +
'<button type="button" class="w-group" data-page="journey" style="--gc:#c8102e"><span class="ic">🧭</span><span class="range">My Journey</span><span class="ar" lang="ar">رحلتي</span><span class="sub">مساري ونقاطي ومراجعتي</span></button>' +
'<button type="button" class="w-group" data-page="map" style="--gc:#007a3d"><span class="ic">🗺️</span><span class="range">Oman Map</span><span class="ar" lang="ar">خريطة عمان</span><span class="sub">Explore 11 governorates in English · استكشف ١١ محافظة</span></button>' +
'<button type="button" class="w-group" data-page="writing" style="--gc:#805ad5"><span class="ic">✍️</span><span class="range">Writing Assistant</span><span class="ar" lang="ar">مساعد الكتابة</span><span class="sub">اكتب جملة وسننبهك لأخطائك</span></button>' +
'<button type="button" class="w-group" data-page="enjoy" style="--gc:#e08a00"><span class="ic">🎉</span><span class="range">Enjoy Learning</span><span class="ar" lang="ar">استمتع بالتعلّم</span><span class="sub">كلمة اليوم والمهام والتحديات والشهادة</span></button>' +
'</div>' +
'</div>' +
'<div id="wPageEnjoy" class="w-page" hidden>' +
'<div class="w-enjoy"><h2>Enjoy Learning! 🎉</h2><div class="ar2">استمتع بالتعلّم</div>' +
'<p>Play, earn points and collect stars on the falaj · العب واكسب النقاط واجمع النجوم على الفلج</p>' +
'<div class="w-hud"><span class="w-pill">⭐ My Points · نقاطي: <b id="wEnjoyPts">0</b></span>' +
'<span class="w-pill">🔥 Days · أيام متتالية: <b id="wEnjoyDays">1</b></span>' +
'<span class="w-pill">🏅 Badges · شاراتي: <b id="wEnjoyBadges">0</b></span></div>' +
'<div class="w-wotd"><div dir="ltr" style="font-weight:900">📖 Word of the Day</div><div style="font-weight:900;color:#ffd84d">كلمة اليوم — كلمة جديدة كل يوم</div>' +
'<div class="ww" id="wWotd"></div><p id="wWotdMean" style="font-size:19px"></p><p class="ex" id="wWotdEx"></p>' +
'<button type="button" class="w-opt" id="wWotdListen">🔊 Listen · اسمع الكلمة والمثال</button>' +
'<p dir="ltr" id="wWotdQ" style="font-weight:900"></p><div id="wWotdOpts" dir="ltr"></div>' +
'<div id="wWotdFb" style="font-weight:900;margin-top:8px"></div></div>' +
'<p style="font-size:13px">نقاطك وتقدّمك محفوظة على جهازك فقط</p></div>' +
'<div class="w-mission" id="wMission"><button type="button" id="wMissionBtn" aria-expanded="false">🌅 Today\'s Mission · مهمة اليوم — اضغط لتفتح</button>' +
'<div class="body"><p>Falaj Challenge · تحدّي الفلج: رتّب الجملة <b dir="ltr">falaj / The / Oman / in / flows</b></p>' +
'<div id="wFalajOpts"></div><div id="wFalajFb" style="font-weight:900;margin-top:8px"></div></div></div>' +
'<div class="w-mission w-fun" style="border:3px solid #f2b705"><button type="button" aria-expanded="false">👥 Friends Challenge<span class="ar3">تحدّي الأصدقاء بكود — العب ٥ أسئلة، انسخ الكود، وصديقك يلعب نفس الأسئلة · اضغط لتفتح</span></button><div class="body">' +
'<p style="font-weight:900">🎮 Create a challenge, play 5 questions, then copy your code and send it to a friend. Your friend plays the <b>same questions</b> and you compare scores — no account needed!</p>' +
'<p style="font-weight:700">اصنع تحدياً والعب ٥ أسئلة، ثم انسخ الكود وأرسله لصديقك. سيلعب نفس الأسئلة وتقارنان النقاط — دون حساب!</p>' +
'<button type="button" class="w-opt" id="wFriendCreate">▶ Create Challenge · اصنع تحدياً</button>' +
'<div style="margin-top:10px"><input id="wFriendCode" dir="ltr" placeholder="EE-XXXXX" aria-label="Friend challenge code · كود تحدي الصديق" style="text-transform:uppercase;text-align:center;letter-spacing:2px">' +
'<button type="button" class="w-opt" id="wFriendJoin">Join Challenge · العب تحدي صديقك</button></div>' +
'<div id="wFriendPlay"></div><div id="wFriendOut" style="font-weight:900;margin-top:8px"></div>' +
'<p style="font-size:13px;font-weight:700">الكود يحمل الأسئلة ونتيجتك فقط، ونقاطك محفوظة على جهازك ولا تُرفع أبداً</p></div></div>' +
'<div id="wFun">' +
'<div class="w-mission w-fun" style="border:3px solid #f47220"><button type="button" aria-expanded="false">🧡 1 · Grade 5 Adventure<span class="ar3">مغامرة الصف الخامس — وحدات الفصلين: كلمات وقواعد وتحديات · اضغط لتفتح</span></button><div class="body"><p dir="ltr" style="text-align:left;font-weight:900">Term 1 and Term 2 · الفصل الأول والفصل الثاني — اختر الفصل ثم الوحدة، اسمع الكلمات، تعلّم القاعدة، واكسب النقاط!</p><p id="wG5Prog" style="font-weight:900"></p><div id="wG5Terms"></div><div id="wG5Units" style="margin-top:8px"></div><div id="wG5Card"></div><p style="font-size:13px;font-weight:700">نقاطك وتقدّمك محفوظة على جهازك فقط، ولا تُرفع أبداً</p></div></div>' +
'<div class="w-mission w-fun"><button type="button" aria-expanded="false">⚡ 2 · Daily Challenge<span class="ar3">تحدّي اليوم — أسئلة قصيرة بنقاط وشارات · اضغط لتفتح</span></button><div class="body"><div id="wDaily"></div><p id="wBadges" style="font-weight:900"></p></div></div>' +
'<div class="w-mission w-fun"><button type="button" aria-expanded="false">🎮 3 · Unit Games<span class="ar3">ألعاب الوحدة الأعمق — 6 تحديات: مفردات وتهجئة وقواعد وجمل · اضغط لتفتح</span></button><div class="body"><label>Grade · الصف <select id="wUG"></select></label><label>Unit · الوحدة <select id="wUU"></select></label><button type="button" class="w-opt" id="wUStart">▶ Play · العب</button><button type="button" class="w-opt" id="wUOpen">Open Grade · افتح الصف في المنصة</button><div id="wUnit"></div></div></div>' +
'<div class="w-mission w-fun"><button type="button" aria-expanded="false">🌴 4 · Story of the Week<span class="ar3">قصة الأسبوع — اسمع بصوت جهازك وأجب · اضغط لتفتح</span></button><div class="body"><h3 dir="ltr" id="wStoryT" style="text-align:left"></h3><p dir="ltr" id="wStory" style="text-align:left;line-height:1.9;font-weight:700"></p><button type="button" class="w-opt" id="wStoryListen">🔊 Listen · اسمع القصة</button><div id="wStoryQ"></div></div></div>' +
'<div class="w-mission w-fun"><button type="button" aria-expanded="false">🏅 5 · My Certificate<span class="ar3">شهادة إنجازي — باسمك ونقاطك، تُحفظ على جهازك فقط · اضغط لتفتح</span></button><div class="body"><input id="wCertName" dir="ltr" placeholder="Your name · اسمك" aria-label="Your name"><button type="button" class="w-opt" id="wCertMake">Make Certificate · اصنع الشهادة</button><div id="wCertOut" style="margin-top:10px"></div></div></div>' +
'<div class="w-mission w-fun"><button type="button" aria-expanded="false">🎯 6 · Smart Mistakes<span class="ar3">مراجعة أخطائي الذكية — أخطاؤك ترجع لك حتى تتقنها · اضغط لتفتح</span></button><div class="body"><p id="wMistInfo" style="font-weight:900"></p><button type="button" class="w-opt" id="wMistStart">▶ Review My Mistakes · راجع أخطائي</button><div id="wMist"></div><p style="font-size:13px;font-weight:700">أخطاؤك ونقاطك محفوظة على جهازك فقط، ولا تُرفع أبداً</p></div></div>' +
'</div>' +
(continueBtn ? '<div class="w-cta">' + continueBtn + '</div>' : '') +
'</div>' +
'<div id="wPageGrades" hidden>' +
'<h2 class="w-title" dir="ltr">Choose Your Grade</h2><p class="w-title-sub" style="font-size:19px;color:#0e7c86">اختر صفّك</p>' +
'<p class="w-title-sub">ثلاث محطات على الفلج، وكل محطة فيها صفوفها</p>' +
'<div class="w-groups">' + groups + '</div>' + panels +
'</div>' +
'<div id="wPageMap" class="w-page" hidden>' +
'<h2 class="w-title" dir="ltr">🗺️ Oman Map</h2><p class="w-title-sub" style="font-size:19px;color:#007a3d">خريطة عمان التعليمية</p>' +
'<p class="w-title-sub" dir="ltr">Tap a governorate. Learn its English name, new words and famous places, listen, then answer 2 challenges and earn 10 points!</p>' +
'<p class="w-title-sub">اضغط على محافظة، تعلّم كلماتها وأماكنها المشهورة بالإنجليزية، اسمع ثم أجب عن تحدّيين واكسب ١٠ نقاط</p>' +
'<div class="w-points">⭐ My Points · نقاطي: <span id="wOmanPts">0</span> · <span id="wGovProg" dir="ltr"></span></div>' +
'<div class="w-govs" id="wGovs"></div>' +
'<div class="w-govcard" id="wGovCard" hidden></div>' +
'</div>' +
'<div id="wPageWriting" class="w-page" hidden>' +
'<h2 class="w-title" dir="ltr">✍️ Writing Assistant</h2><p class="w-title-sub" style="font-size:19px;color:#805ad5">مساعد الكتابة</p>' +
'<p class="w-title-sub">اكتب جملة إنجليزية، وسينبّهك المساعد لأخطاء بسيطة ويقترح تحسينًا — دون أن يكتب بدلًا منك</p>' +
'<div class="w-points">⭐ نقاطي: <span id="wWritePts">0</span></div>' +
'<details class="w-hint"><summary style="cursor:pointer;font-weight:900">Sentence Starters · بدايات جمل — اضغط لتفتح</summary><p>اختر بداية فقط وأكمل بصياغتك:</p>' +
'<button type="button" class="w-ex" data-start="In my opinion, ">In my opinion, …</button><button type="button" class="w-ex" data-start="First, ">First, …</button>' +
'<button type="button" class="w-ex" data-start="I like it because ">I like it because …</button><button type="button" class="w-ex" data-start="Yesterday, I ">Yesterday, I …</button></details>' +
'<details class="w-hint"><summary style="cursor:pointer;font-weight:900">My Writing Goal · هدف كتابتي — اضغط لتفتح</summary>' +
'<label>Today I will add · اليوم سأضيف <select id="wWriteGoal"><option value="adjective">an adjective · صفة</option><option value="because">because + reason · سبب</option><option value="connector">First / Then / Finally · روابط</option><option value="place">place or time · مكان أو وقت</option></select></label>' +
'<p style="font-size:13px">هدفك ومحاولاتك ونقاطك على جهازك فقط، ولا تُرفع أبداً</p></details>' +
'<div id="wExamples"></div>' +
'<textarea class="w-write" id="wWriteTxt" placeholder="Write your sentence here..." aria-label="اكتب جملتك بالإنجليزية"></textarea>' +
'<p id="wWriteInfo" style="font-weight:900;text-align:center"></p>' +
'<div class="w-cta"><button type="button" class="w-btn w-start" id="wWriteCheck">Check My Sentence · افحص جملتي 🔍</button>' +
'<button type="button" class="w-opt" id="wWriteListen">🔊 Listen · اسمع جملتي</button><button type="button" class="w-opt" id="wWriteClear">Clear · امسح</button></div>' +
'<div id="wWriteOut"></div>' +
'</div>' +
'</section>' +
'</div></div>' +
'<button type="button" class="w-search" id="wSearch" aria-label="بحث شامل · Global search">🔍 بحث · Search</button>';
var PAGES = {welcome:'الترحيب', hub:'الرئيسية', grades:'الرئيسية › اختر صفك',
explore:'الرئيسية › استكشف واستمتع', journey:'الرئيسية › استكشف واستمتع › رحلتي', enjoy:'الرئيسية › استكشف واستمتع › استمتع بالتعلّم', map:'الرئيسية › استكشف واستمتع › خريطة عمان', writing:'الرئيسية › استكشف واستمتع › مساعد الكتابة'};
var stack = [step === 2 ? 'hub' : 'welcome'], idx = 0;
function renderPage() {
var page = stack[idx];
root.getElementById('wStep1').hidden = page !== 'welcome';
root.getElementById('wStep2').hidden = page === 'welcome';
root.getElementById('wPageHub').hidden = page !== 'hub';
root.getElementById('wPageExplore').hidden = page !== 'explore' && page !== 'journey';
root.getElementById('wPageEnjoy').hidden = page !== 'enjoy';
root.getElementById('wPageGrades').hidden = page !== 'grades';
root.getElementById('wPageMap').hidden = page !== 'map';
root.getElementById('wPageWriting').hidden = page !== 'writing';
root.getElementById('wCrumb').textContent = PAGES[page] || 'الرئيسية';
root.getElementById('wNavBack').disabled = idx <= 0;
root.getElementById('wNavFwd').disabled = idx >= stack.length - 1;
['wPageHub','wPageExplore','wPageEnjoy','wPageGrades','wPageMap','wPageWriting'].forEach(function(id){var el=root.getElementById(id);if(el&&!el.hidden){el.classList.remove('w-pagein');void el.offsetWidth;el.classList.add('w-pagein');}});
var wrap = root.querySelector('.w-wrap');
if (wrap) wrap.classList.toggle('w-wrap1', page === 'welcome');
if (page === 'journey') { if (window.__eeOpenJourney) window.__eeOpenJourney(); }
else if (window.__eeCloseJourney) window.__eeCloseJourney();
host.scrollTop = 0;
}
function navigate(page) {
if (stack[idx] === page) { renderPage(); return; }
stack = stack.slice(0, idx + 1); stack.push(page); idx++;
renderPage();
}
function goNav(delta) {
var n = idx + delta;
if (n < 0 || n >= stack.length) return;
idx = n; renderPage();
}
window.__eeNav = {
back: function () { goNav(-1); },
forward: function () { goNav(1); },
home: function () { navigate('hub'); }
};
root.getElementById('wSearch').addEventListener('click', function () {
if (window.__eeOpenSearch) { window.__eeOpenSearch(); return; }
var b = document.getElementById('ee-search-btn');
if (b) b.click();
});
root.getElementById('wStart').addEventListener('click', function () { navigate('hub'); });
root.getElementById('wNavBack').addEventListener('click', function () { goNav(-1); });
root.getElementById('wNavFwd').addEventListener('click', function () { goNav(1); });
root.getElementById('wNavHome').addEventListener('click', function () { navigate('hub'); });
root.querySelectorAll('[data-page]').forEach(function (btn) {
btn.addEventListener('click', function () { navigate(btn.dataset.page); });
});
root.querySelectorAll('.w-continue').forEach(function (b) {
b.addEventListener('click', function () { enterApp(last.hash); });
});
root.querySelectorAll('.w-group[data-group]').forEach(function (btn) {
btn.addEventListener('click', function () {
var i = btn.dataset.group;
var panel = root.getElementById('wGrades' + i);
var open = panel.classList.contains('open');
root.querySelectorAll('.w-grades').forEach(function (p) { p.classList.remove('open'); });
root.querySelectorAll('.w-group[data-group]').forEach(function (x) { x.setAttribute('aria-expanded', 'false'); });
if (!open) {
panel.classList.add('open');
btn.setAttribute('aria-expanded', 'true');
panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
});
});
var ostate = omanState(); ostate.pts = ostate.pts || 0; ostate.done = ostate.done || {}; ostate.clean = ostate.clean || {};
function showOmanPts() {
root.getElementById('wOmanPts').textContent = ostate.pts;
root.getElementById('wWritePts').textContent = ostate.pts;
var ep=root.getElementById('wEnjoyPts'); if(ep) ep.textContent=ostate.pts;
var eb=root.getElementById('wEnjoyBadges');
if(eb) eb.textContent=[10,40,80,150].filter(function(t){return ostate.pts>=t;}).length;
}
var govSel = -1;
ostate.govq = ostate.govq || {};
function govDoneCount(){ return GOVS.filter(function(g){return ostate.done[g[1]];}).length; }
function renderGovs() {
var el = root.getElementById('wGovs'); el.innerHTML = '';
var pr = root.getElementById('wGovProg');
if (pr) pr.textContent = 'Explored ' + govDoneCount() + ' of 11 governorates';
GOVS.forEach(function (g, i) {
var b = document.createElement('button');
b.type = 'button';
b.className = 'w-gov' + (i === govSel ? ' sel' : '') + (ostate.done[g[1]] ? ' done' : '');
b.setAttribute('aria-expanded', i === govSel ? 'true' : 'false');
b.innerHTML = '<span dir="ltr">' + g[1] + (ostate.done[g[1]] ? ' ✓' : '') + '</span><small lang="ar">' + g[0] + '</small>';
b.addEventListener('click', function () { govSel = i; renderGovs(); showGov(g); });
el.appendChild(b);
});
}
function showGov(g) {
var card = root.getElementById('wGovCard');
card.hidden = false;
if (ostate.done[g[1]] && !ostate.govq[g[1]]) ostate.govq[g[1]] = {0:1,1:1};
var qs = [[g[4], g[5], g[6]], [g[9], g[10], g[11]]];
card.innerHTML = '<h3 dir="ltr" style="text-align:left">🗺️ ' + g[1] + ' <span lang="ar" style="font-size:16px;color:#007a3d">· ' + g[0] + '</span></h3>' +
'<p dir="ltr" style="text-align:left;font-weight:900">🏙️ Main city: ' + g[7] + '</p>' +
'<p class="fact" dir="ltr">📖 ' + g[8] + '</p>' +
'<button type="button" class="w-opt" id="wGovListen" dir="ltr">🔊 Listen · اسمع</button>' +
'<p dir="ltr" style="text-align:left;font-weight:900;margin:10px 0 2px">✏️ New Words · كلمات جديدة</p><div>' +
g[2].split('|').map(function (x) { return '<span class="w-chip2" dir="ltr">' + x + '</span>'; }).join('') +
'</div><p dir="ltr" style="text-align:left;font-weight:700">📍 Famous Places: ' + g[3] + '</p>' +
qs.map(function (q, qi) {
return '<p dir="ltr" style="text-align:left;font-weight:900">🎯 Challenge ' + (qi + 1) + ' · تحدّي ' + (qi + 1) + ' (+5 ⭐)</p>' +
'<p dir="ltr" style="text-align:left;font-weight:800">' + q[0] + '</p><div>' +
q[1].split('|').map(function (o, i) {
return '<button type="button" class="w-opt" data-q="' + qi + '" data-i="' + i + '" dir="ltr">' + o + '</button>';
}).join('') + '</div><div id="wGovFb' + qi + '" style="font-weight:800;margin-top:6px"></div>';
}).join('') +
'<p style="font-size:13px;font-weight:700">نقاطك وتقدّمك محفوظة على جهازك فقط، ولا تُرفع أبداً</p>';
var lb = root.getElementById('wGovListen');
if (lb) lb.addEventListener('click', function () {
try { speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(g[1] + '. Main city: ' + g[7] + '. ' + g[8]);
u.lang = 'en-GB'; u.rate = 0.92; speechSynthesis.speak(u); } catch (e) {}
});
card.querySelectorAll('.w-opt[data-q]').forEach(function (b) {
b.addEventListener('click', function () {
var qi = +b.dataset.q, q = qs[qi];
var fb = root.getElementById('wGovFb' + qi);
if (+b.dataset.i === q[2]) {
b.classList.add('right');
ostate.govq[g[1]] = ostate.govq[g[1]] || {};
if (!ostate.govq[g[1]][qi]) {
ostate.govq[g[1]][qi] = 1; ostate.pts += 5;
if (ostate.govq[g[1]][0] && ostate.govq[g[1]][1]) ostate.done[g[1]] = 1;
omanSave(ostate); showOmanPts(); renderGovs();
fb.textContent = ostate.done[g[1]] ? '🎉 Excellent! +5 points — Governorate explored ✓' : '🎉 Excellent! +5 points ⭐';
} else fb.textContent = '🎉 Correct! You earned these points before.';
} else {
b.classList.add('wrong');
try { recordMistake([q[0], q[1].split('|'), q[1].split('|')[q[2]]]); } catch (e) {}
fb.textContent = 'Try again 💪 Hint: read the words and famous places above. · حاول مرة أخرى';
}
});
});
card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
renderGovs(); showOmanPts();
(function(){
var today=new Date().toDateString();
ostate.days=ostate.days||[]; ostate.mission=ostate.mission||{};
if(ostate.days.indexOf(today)<0){ostate.days.push(today); omanSave(ostate);}
var dEl=root.getElementById('wEnjoyDays'); if(dEl) dEl.textContent=ostate.days.length;
var m=root.getElementById('wMission'), mb=root.getElementById('wMissionBtn');
if(mb) mb.addEventListener('click',function(){
var open=m.classList.toggle('open'); mb.setAttribute('aria-expanded',open?'true':'false');
});
var words=[['curious','فضولي يحب المعرفة','The curious student asks many questions.'],
['journey','رحلة','Our journey to Nizwa was wonderful.'],
['brave','شجاع','The brave boy helped his friend.'],
['discover','يكتشف','Scientists discover new animals in the sea.'],
['talent','موهبة','She has a talent for singing.'],
['healthy','صحي','Fruit and vegetables keep us healthy.'],
['creative','مبدع','Creative students make beautiful posters.'],
['protect','يحمي','We must protect animals in danger.'],
['environment','البيئة','Keep the environment clean and green.'],
['recycle','يعيد التدوير','We recycle paper, plastic and glass.'],
['adventure','مغامرة','Reading a story is a great adventure.'],
['treasure','كنز','Books are a treasure of knowledge.'],
['practise','يتدرب / يمارس','Practise English every day.'],
['improve','يحسّن / يتحسن','Reading helps you improve your English.'],
['remember','يتذكر','Remember to do your homework.'],
['achieve','يحقق / ينجز','You can achieve your dream with hard work.'],
['challenge','تحدٍّ','Every challenge makes you stronger.'],
['confident','واثق','Be confident when you speak English.'],
['describe','يصف','Describe your favourite place in Oman.'],
['explain','يشرح','The teacher will explain the lesson again.'],
['explore','يستكشف','Let us explore the old fort together.'],
['imagine','يتخيل','Imagine you are flying over the falaj.'],
['prepare','يستعد / يجهّز','Prepare your bag before school.'],
['proud','فخور','I am proud of my school and my country.'],
['success','نجاح','Hard work is the key to success.'],
['together','معاً','We learn better together.'],
['wonderful','رائع','Oman is a wonderful country.'],
['famous','مشهور','Muscat is famous for its beautiful sea.']];
var dayNo=Math.floor(Date.now()/86400000);
var wi=dayNo%words.length, w=words[wi];
var wEl=root.getElementById('wWotd'); if(wEl) wEl.textContent=w[0];
var mEl=root.getElementById('wWotdMean'); if(mEl) mEl.textContent='المعنى: '+w[1];
var eEl=root.getElementById('wWotdEx'); if(eEl) eEl.textContent=w[2];
var lEl=root.getElementById('wWotdListen');
if(lEl) lEl.addEventListener('click',function(){try{speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(w[0]+'. '+w[2]);u.lang='en-GB';u.rate=.9;speechSynthesis.speak(u);}catch(e){}});
var qEl=root.getElementById('wWotdQ');
if(qEl) qEl.textContent='🎯 Quick question: '+w[2].replace(new RegExp(w[0],'i'),'_____');
var opts=[w[0],words[(wi+7)%words.length][0],words[(wi+15)%words.length][0]];
opts.sort(function(a,b){return ((a.charCodeAt(0)+dayNo)%3)-((b.charCodeAt(0)+dayNo)%3);});
var oEl=root.getElementById('wWotdOpts');
if(oEl) opts.forEach(function(o){
var b=document.createElement('button'); b.type='button'; b.className='w-opt'; b.textContent=o;
b.addEventListener('click',function(){
var fb=root.getElementById('wWotdFb');
if(o===w[0]){ b.classList.add('right');
if(!ostate.mission['wotd-'+today]){ ostate.mission['wotd-'+today]=1; ostate.pts+=10; omanSave(ostate); showOmanPts();
fb.textContent='🎉 أحسنت! تعلّمت كلمة اليوم +10 نقاط ⭐ — عد غداً لكلمة جديدة'; }
else fb.textContent='🎉 صحيح! أخذت نقاط كلمة اليوم من قبل يا بطل — عد غداً لكلمة جديدة';
} else { b.classList.add('wrong'); fb.textContent='حاول مرة أخرى، أنت قريب! 💪'; }
});
oEl.appendChild(b);
});
function missionQuiz(elId,fbId,options,correct,key,msg){
var el=root.getElementById(elId); if(!el) return;
options.forEach(function(o){
var b=document.createElement('button'); b.type='button'; b.className='w-opt'; b.textContent=o;
b.addEventListener('click',function(){
var fb=root.getElementById(fbId);
if(o===correct){ b.classList.add('right');
if(!ostate.mission[key]){ ostate.mission[key]=1; ostate.pts+=10; omanSave(ostate); showOmanPts();
fb.textContent=msg+' +10 نقاط ⭐'; }
else fb.textContent='🎉 صحيح! أنجزتها من قبل يا بطل';
} else { b.classList.add('wrong'); fb.textContent='حاول مرة أخرى، أنت قريب! 💪'; }
});
el.appendChild(b);
});
}
missionQuiz('wFalajOpts','wFalajFb',
['The falaj flows in Oman.','Oman flows the in falaj.','Flows falaj Oman the in.'],
'The falaj flows in Oman.','falaj-'+today,'أبحرت بنجاح على الفلج ⛵');
})();
(function(){
root.querySelectorAll('.w-fun>button').forEach(function(b){
b.addEventListener('click',function(){
var box=b.parentElement, open=box.classList.contains('open');
root.querySelectorAll('.w-fun').forEach(function(x){x.classList.remove('open');x.querySelector('button').setAttribute('aria-expanded','false');});
if(!open){box.classList.add('open');b.setAttribute('aria-expanded','true');}
});
});
ostate.fun=ostate.fun||{};ostate.mistakes=ostate.mistakes||{};
function recordMistake(q){var m=ostate.mistakes[q[0]]||{q:q[0],o:q[1],a:q[2],n:0,ok:0};m.n++;m.ok=0;ostate.mistakes[q[0]]=m;omanSave(ostate);mistInfo();}
function mistInfo(){var el=root.getElementById('wMistInfo');if(!el)return;var c=Object.keys(ostate.mistakes).length;
el.textContent=c?('🎯 عندك '+c+' سؤال يحتاج مراجعة — أجب صح مرتين ليختفي من قائمتك'):'🌟 لا أخطاء محفوظة بعد! العب التحديات والألعاب، وأي خطأ سيظهر هنا لتراجعه.';}
function award(key,pts,fb){
if(!ostate.fun[key]){ostate.fun[key]=1;ostate.pts+=pts;omanSave(ostate);showOmanPts();badges();
fb.textContent='🎉 أحسنت! +'+pts+' نقاط ⭐';}
else fb.textContent='🎉 صحيح! أخذت نقاطها من قبل يا بطل';
}
function badges(){
var names=[[10,'🌱 Falaj Starter · بداية الفلج'],[40,'⛵ Falaj Sailor · بحّار الفلج'],
[80,'⭐ English Star · نجم الإنجليزية'],[150,'🏆 Falaj Champion · بطل الفلج']];
var got=names.filter(function(n){return ostate.pts>=n[0];}).map(function(n){return n[1];});
var el=root.getElementById('wBadges');
if(el)el.textContent='🏅 My Badges · شاراتي: '+(got.length?got.join(' · '):'اكسب 10 نقاط لأول شارة');
}
function quiz(el,qs,prefix){
el.innerHTML='';
qs.forEach(function(q,i){
var d=document.createElement('div');
d.innerHTML='<p dir="ltr" style="text-align:left;font-weight:900">'+(i+1)+'. '+q[0]+'</p>';
var fb=document.createElement('div');fb.style.fontWeight='900';
q[1].forEach(function(o){
var b=document.createElement('button');b.type='button';b.className='w-opt';b.dir='ltr';b.textContent=o;
b.addEventListener('click',function(){
if(o===q[2]){b.classList.add('right');award(prefix+'-'+i,5,fb);}
else{b.classList.add('wrong');recordMistake(q);fb.textContent='حاول مرة أخرى، أنت قريب! 💪 وحُفظ السؤال في مراجعة أخطائك 🎯';}
});
d.appendChild(b);
});
d.appendChild(fb);el.appendChild(d);
});
}
var now=new Date(), day=now.toDateString(),
seed=now.getFullYear()*372+(now.getMonth()+1)*31+now.getDate();
var DAILY=[
['She ___ happy today.',['is','are','am'],'is'],
['The opposite of hot is ___.',['cold','big','fast'],'cold'],
['We ___ to school every day.',['go','goes','going'],'go'],
['I see a ___ in the sky.',['bird','book','chair'],'bird'],
['He ___ football on Friday.',['plays','play','playing'],'plays'],
['A place to borrow books is a ___.',['library','market','garden'],'library'],
['Yesterday, we ___ to the wadi.',['went','go','goes'],'went'],
['The falaj carries ___ to farms.',['water','sand','snow'],'water'],
['Choose: I like apples ___ oranges.',['and','but','because'],'and'],
['She is ___ than her brother.',['taller','tall','tallest'],'taller'],
['___ you like dates? Yes, I do.',['Do','Does','Is'],'Do'],
['The camel lives in the ___.',['desert','sea','sky'],'desert']];
quiz(root.getElementById('wDaily'),
[0,1,2].map(function(i){return DAILY[(seed+i*4)%DAILY.length];}),'daily-'+day);
badges();
var VOC=[['water','ماء'],['mountain','جبل'],['garden','حديقة'],['library','مكتبة'],
['journey','رحلة'],['brave','شجاع'],['discover','يكتشف'],['protect','يحمي'],
['market','سوق'],['village','قرية'],['weather','طقس'],['friend','صديق'],
['harvest','حصاد'],['ancient','قديم'],['curious','فضولي'],['adventure','مغامرة'],
['treasure','كنز'],['invent','يخترع'],['celebrate','يحتفل'],['environment','بيئة']];
var GRAM=[
['They ___ happy.',['are','is','am'],'are'],
['She ___ her homework yesterday.',['did','does','do'],'did'],
['If it rains, we ___ at home.',['will stay','stays','stayed'],'will stay'],
['This book is ___ than that one.',['better','good','best'],'better'],
['He has lived here ___ 2020.',['since','for','from'],'since'],
['The report ___ by the students.',['was written','writes','write'],'was written'],
['We must ___ our falaj clean.',['keep','keeps','kept yesterday'],'keep'],
['She is good ___ English.',['at','in to','on of'],'at'],
['___ many stars can you see?',['How','What time','Where is'],'How'],
['They ___ dates in the market now.',['are buying','buys','buy yesterday'],'are buying']];
/* Friends Challenge: code carries seed + creator score, no accounts, device only */
ostate.friend=ostate.friend||{};
function friendCode(seed,score){
var s=seed.toString(36).toUpperCase();while(s.length<3)s='0'+s;
var body=s+score,chk=0;
for(var i=0;i<body.length;i++)chk=(chk*7+body.charCodeAt(i))%36;
return 'EE-'+body+chk.toString(36).toUpperCase();
}
function friendParse(raw){
var c=(raw||'').trim().toUpperCase().replace(/\s+/g,'');
if(c.indexOf('EE-')!==0)c='EE-'+c;
var body=c.slice(3);
if(!/^[0-9A-Z]{5}$/.test(body))return null;
var seed=parseInt(body.slice(0,3),36),score=+body[3];
if(!(score>=0&&score<=5))return null;
if(friendCode(seed,score)!==c)return null;
return {code:c,seed:seed,score:score};
}
function friendQuestions(seed){
var pool=DAILY.concat(GRAM),idx=pool.map(function(_,i){return i;}),x=seed+1;
for(var i=idx.length-1;i>0;i--){x=(x*1664525+1013904223)>>>0;var j=x%(i+1),t=idx[i];idx[i]=idx[j];idx[j]=t;}
return idx.slice(0,5).map(function(n,k){
var q=pool[n],opts=q[1].slice(),r=(seed+k)%opts.length;
opts=opts.slice(r).concat(opts.slice(0,r));
return [q[0],opts,q[2]];
});
}
function friendPlay(seed,creatorScore){
var box=root.getElementById('wFriendPlay'),out=root.getElementById('wFriendOut');
box.innerHTML='';out.innerHTML='';
var qs=friendQuestions(seed),answered=0,score=0;
var head=document.createElement('p');head.style.fontWeight='900';
head.textContent=creatorScore===null?'🎮 Your challenge — answer 5 questions! · تحديك: أجب عن ٥ أسئلة، كل إجابة صحيحة من أول مرة = ٥ نقاط'
:'🎮 Your friend scored '+(creatorScore*5)+' / 25 — can you beat it? · صديقك جاب '+(creatorScore*5)+' من ٢٥، هل تتفوق عليه؟';
box.appendChild(head);
qs.forEach(function(q,i){
var d=document.createElement('div');
d.innerHTML='<p dir="ltr" style="text-align:left;font-weight:900">'+(i+1)+'. '+q[0]+'</p>';
var fb=document.createElement('div');fb.style.fontWeight='900';var done=false;
q[1].forEach(function(o){
var b=document.createElement('button');b.type='button';b.className='w-opt';b.dir='ltr';b.textContent=o;
b.addEventListener('click',function(){
if(done)return;done=true;answered++;
d.querySelectorAll('button').forEach(function(x){x.disabled=true;});
if(o===q[2]){b.classList.add('right');score++;
var key='friend-'+seed+'-'+i;
if(!ostate.fun[key]){ostate.fun[key]=1;ostate.pts+=5;omanSave(ostate);showOmanPts();badges();
fb.textContent='🎉 Correct! +5 points ⭐';}
else fb.textContent='🎉 Correct! أخذت نقاطها من قبل يا بطل';}
else{b.classList.add('wrong');recordMistake(q);
fb.textContent='❌ الصحيحة: '+q[2]+' — وحُفظت في مراجعة أخطائك 🎯';}
if(answered===5)friendFinish(seed,score,creatorScore);
});
d.appendChild(b);
});
d.appendChild(fb);box.appendChild(d);
});
}
function friendFinish(seed,score,creatorScore){
var out=root.getElementById('wFriendOut');out.innerHTML='';
var pts=score*5;
if(creatorScore===null){
var code=friendCode(seed,score);
ostate.friend.last=code;ostate.friend.lastScore=pts;omanSave(ostate);
out.innerHTML='<p>🏁 Your score · نتيجتك: '+pts+' / 25</p>'+
'<p>👥 Send this code to your friend · أرسل هذا الكود لصديقك:</p>';
var inp=document.createElement('input');inp.dir='ltr';inp.readOnly=true;inp.value=code;
inp.style.cssText='font:inherit;font-weight:900;font-size:22px;text-align:center;letter-spacing:3px;padding:10px;border:3px solid #f2b705;border-radius:12px;margin:4px';
inp.setAttribute('aria-label','Your challenge code · كود التحدي');
out.appendChild(inp);
var cp=document.createElement('button');cp.type='button';cp.className='w-opt';
cp.textContent='📋 Copy Code · انسخ الكود';
cp.addEventListener('click',function(){
inp.select();inp.setSelectionRange(0,inp.value.length);
function ok(){cp.textContent='✅ Copied! · تم النسخ، أرسله لصديقك';}
if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(code).then(ok,function(){try{document.execCommand('copy');ok();}catch(e){}});
else{try{document.execCommand('copy');ok();}catch(e){}}
});
out.appendChild(cp);
var note=document.createElement('p');
note.textContent='صديقك يفتح Friends Challenge ويلصق الكود، فيلعب نفس أسئلتك الخمسة وتقارنان النقاط.';
out.appendChild(note);
}else{
var code2=friendCode(seed,creatorScore);
ostate.friend.joined=ostate.friend.joined||{};ostate.friend.joined[code2]=pts;omanSave(ostate);
var verdict=pts>creatorScore*5?'🏆 You win! فزت على صديقك يا بطل!'
:(pts===creatorScore*5?'🤝 A draw! تعادل مع صديقك!'
:'💪 Your friend wins this time — challenge them again! صديقك فاز هذه المرة، تحدّاه من جديد!');
out.innerHTML='<p>🏁 Your score · نتيجتك: '+pts+' / 25 · Friend · صديقك: '+(creatorScore*5)+' / 25</p><p>'+verdict+'</p>';
var again=document.createElement('button');again.type='button';again.className='w-opt';
again.textContent='👥 Create My Challenge · اصنع تحدياً جديداً';
again.addEventListener('click',function(){root.getElementById('wFriendCreate').click();});
out.appendChild(again);
}
}
root.getElementById('wFriendCreate').addEventListener('click',function(){
friendPlay(Math.floor(Math.random()*46656),null);
});
root.getElementById('wFriendJoin').addEventListener('click',function(){
var p=friendParse(root.getElementById('wFriendCode').value);
var out=root.getElementById('wFriendOut');
if(!p){root.getElementById('wFriendPlay').innerHTML='';
out.textContent='⚠️ الكود غير صحيح — تأكد منه مثل EE-AB3C4 وحاول مرة أخرى';return;}
friendPlay(p.seed,p.score);
});
if(ostate.friend.last){
var lf=root.getElementById('wFriendOut');
lf.innerHTML='<p>👥 آخر تحدي صنعته على جهازك: <b dir="ltr">'+ostate.friend.last+'</b> · نتيجتك '+(ostate.friend.lastScore||0)+' / 25 — أرسله لصديق أو اصنع تحدياً جديداً</p>';
}
var gSel=root.getElementById('wUG'),uSel=root.getElementById('wUU');
for(var g=1;g<=12;g++)gSel.innerHTML+='<option>'+g+'</option>';
for(var u=1;u<=8;u++)uSel.innerHTML+='<option>'+u+'</option>';
gSel.value='5';
root.getElementById('wUOpen').addEventListener('click',function(){enterApp('#/g'+gSel.value);});
root.getElementById('wUStart').addEventListener('click',function(){
var g=+gSel.value,u=+uSel.value,k=(g*8+u),lvl=g<=4?'🌱 Easy · سهل':(g<=8?'⛵ Medium · متوسط':'🏆 Challenge · تحدٍّ');
var v=VOC[k%VOC.length],v2=VOC[(k+5)%VOC.length];
var opts=[v[1],VOC[(k+3)%VOC.length][1],VOC[(k+7)%VOC.length][1]];
var opts2=[v2[0],VOC[(k+9)%VOC.length][0],VOC[(k+13)%VOC.length][0]];
var spell=v[0].length>4?v[0].slice(0,-1)+v[0].slice(-2,-1):v[0]+'e';
quiz(root.getElementById('wUnit'),[
['Grade '+g+' · Unit '+u+' · '+lvl+' — What does "'+v[0]+'" mean?',opts,v[1]],
['Grade '+g+' · Unit '+u+' — Which word means "'+v2[1]+'"?',opts2,v2[0]],
['Grade '+g+' · Unit '+u+' — Choose the correct spelling.',[v[0],spell,v[0]+'s'],v[0]],
GRAM[k%GRAM.length],GRAM[(k+4)%GRAM.length],
['Grade '+g+' · Unit '+u+' — Choose the correct sentence.',
['The falaj is beautiful.','Falaj beautiful the is.','Beautiful falaj the.'],
'The falaj is beautiful.']
],'unit-'+g+'-'+u);
});
var STORIES=[
['The Little Falaj Keeper',
'Salim lived near a falaj. Every morning he opened the water gate for the farms. One day, a small bird could not fly. Salim gave it water and kept it safe. A week later, the bird flew over the palm trees. Salim smiled: helping others makes the falaj of kindness flow.',
[['What did Salim open every morning?',['The water gate','A shop','A school'],'The water gate'],
['How did Salim help the bird?',['He gave it water','He hid it','He sold it'],'He gave it water']]],
['Mariam and the Library',
'Mariam loved stories. Every Thursday she borrowed a book from the library. One day she read about the sea turtles of Ras Al Jinz. She told her class, and together they made a poster: Keep our beaches clean for the turtles!',
[['When did Mariam borrow a book?',['Every Thursday','Every Monday','Never'],'Every Thursday'],
['What was the poster about?',['Clean beaches for turtles','A football match','A market'],'Clean beaches for turtles']]],
['The Brave Camel',
'In the desert, a young camel walked with his mother. The wind blew the sand everywhere. The little camel stayed close and did not stop. At last they reached an oasis with cool water and palm trees. "You are brave," said his mother.',
[['Where did the camels walk?',['In the desert','In the sea','In a city'],'In the desert'],
['What did they find at the oasis?',['Cool water and palms','Snow','A train'],'Cool water and palms']]],
['A Garden at School',
'The students planted tomatoes and mint in their school garden. They watered the plants from the falaj channel. After two months, they picked red tomatoes and shared them with their teachers. Working together made the garden grow.',
[['What did the students plant?',['Tomatoes and mint','Apples','Rice'],'Tomatoes and mint'],
['Where did the water come from?',['The falaj channel','The sea','A bottle'],'The falaj channel']]]];
var week=Math.floor(seed/7), st=STORIES[week%STORIES.length];
root.getElementById('wStoryT').textContent='🌴 '+st[0];
root.getElementById('wStory').textContent=st[1];
quiz(root.getElementById('wStoryQ'),st[2],'story-'+week);
root.getElementById('wStoryListen').addEventListener('click',function(){
try{var ut=new SpeechSynthesisUtterance(st[0]+'. '+st[1]);
ut.lang='en-GB';ut.rate=.92;speechSynthesis.cancel();speechSynthesis.speak(ut);}catch(e){}
});
mistInfo();
root.getElementById('wMistStart').addEventListener('click',function(){
var box=root.getElementById('wMist');box.innerHTML='';
var list=Object.keys(ostate.mistakes).map(function(key){return ostate.mistakes[key];})
.sort(function(a,b){return b.n-a.n;}).slice(0,5);
if(!list.length){box.innerHTML='<p style="font-weight:900">🌟 أحسنت! لا أخطاء للمراجعة الآن.</p>';return;}
list.forEach(function(m,i){
var d=document.createElement('div');
d.innerHTML='<p dir="ltr" style="text-align:left;font-weight:900">'+(i+1)+'. '+m.q+'</p>';
var fb=document.createElement('div');fb.style.fontWeight='900';
m.o.forEach(function(o){
var b=document.createElement('button');b.type='button';b.className='w-opt';b.dir='ltr';b.textContent=o;
b.addEventListener('click',function(){
if(o===m.a){b.classList.add('right');m.ok=(m.ok||0)+1;
if(m.ok>=2){delete ostate.mistakes[m.q];omanSave(ostate);mistInfo();
fb.textContent='🏆 أتقنتها! حُذفت من قائمة أخطائك';}
else{omanSave(ostate);fb.textContent='🎉 صحيح مرة! أجب صح مرة أخرى في مراجعة قادمة لتتقنها نهائياً';}}
else{b.classList.add('wrong');m.n++;m.ok=0;omanSave(ostate);mistInfo();
fb.textContent='حاول مرة أخرى 💪 ما زالت في قائمتك للمراجعة';}
});
d.appendChild(b);});
d.appendChild(fb);box.appendChild(d);});
});
root.getElementById('wCertMake').addEventListener('click',function(){
var name=(root.getElementById('wCertName').value||'').trim()||'My Star Student';
var c=document.createElement('canvas');c.width=900;c.height=600;
var x=c.getContext('2d');
x.fillStyle='#12355b';x.fillRect(0,0,900,600);
x.fillStyle='#fffdf4';x.fillRect(28,28,844,544);
x.strokeStyle='#f2b705';x.lineWidth=8;x.strokeRect(48,48,804,504);
x.textAlign='center';x.fillStyle='#0e7c86';
x.font='900 44px system-ui';x.fillText('🏅 Certificate of Achievement',450,140);
x.fillStyle='#55707f';x.font='700 24px system-ui';
x.fillText('Easy English with Yasser Hassan',450,185);
x.fillStyle='#12355b';x.font='900 54px system-ui';x.fillText(name,450,285);
x.font='700 27px system-ui';x.fillStyle='#0e7c86';
x.fillText('⭐ '+ostate.pts+' points · '+(ostate.days?ostate.days.length:1)+' learning days',450,355);
x.fillStyle='#55707f';x.font='700 23px system-ui';
x.fillText('Enjoy Learning · استمتع بالتعلّم',450,420);
x.fillText(new Date().toLocaleDateString('en-GB'),450,475);
var out=root.getElementById('wCertOut');out.innerHTML='';
out.appendChild(c);
var a=document.createElement('a');
a.href=c.toDataURL('image/png');a.download='easy-english-certificate.png';
a.className='w-opt';a.style.display='inline-block';a.style.textDecoration='none';
a.textContent='⬇ Save Certificate · احفظ الشهادة على جهازك';
out.appendChild(document.createElement('br'));out.appendChild(a);
});

var G5=[
[1,1,'🎭','Talent Show','عرض المواهب',[['shy','خجول'],['confident','واثق'],['friendly','ودود'],['polite','مؤدّب'],['tidy','مرتّب'],['juggle','يتلاعب بالكرات']],'Comparative & Superlative · be good at','shorter than … · the shortest … · I\'m good at + verb-ing','My mum is shorter than me. She\'s the shortest person in our family!',
[['What does "confident" mean?',['واثق','خجول','كسول'],'واثق'],['She is ___ than me.',['shorter','short','shortest'],'shorter'],['I\'m good at ___ cakes.',['baking','bake','bakes'],'baking']]],
[1,2,'🕰️','Then and Now','الماضي والحاضر',[['computer','حاسوب'],['keyboard','لوحة مفاتيح'],['tablet','جهاز لوحي'],['email','بريد إلكتروني'],['mobile phone','هاتف محمول'],['letter','رسالة']],'Past Simple · could / couldn\'t','Did you have …? · I could / couldn\'t … when I was five.','Did you have a phone ten years ago?',
[['What does "keyboard" mean?',['لوحة مفاتيح','شاشة','طابعة'],'لوحة مفاتيح'],['Yesterday, we ___ an email.',['sent','send','sends'],'sent'],['___ you swim when you were five?',['Could','Do','Are'],'Could']]],
[1,3,'🚀','Let\'s Explore!','هيا نستكشف',[['planet','كوكب'],['telescope','تلسكوب'],['rocket','صاروخ'],['comet','مذنّب'],['satellite','قمر صناعي'],['spacesuit','بدلة فضاء']],'Will / Won\'t','I\'ll … · I won\'t … (future plans and promises)','I\'ll get him a present. I won\'t get him a book.',
[['What does "telescope" mean?',['تلسكوب','صاروخ','كوكب'],'تلسكوب'],['Tomorrow, we ___ visit the science fair.',['will','will to','wills'],'will'],['I promise: I ___ forget my homework.',['won\'t','willn\'t','not will'],'won\'t']]],
[1,4,'🛍️','Off to the Shops','إلى المحلات',[['pharmacy','صيدلية'],['gift shop','محل هدايا'],['toy shop','محل ألعاب'],['wallet','محفظة'],['save','يوفّر'],['spend','ينفق']],'Relative Clauses · have to','the man who … · the shop where … · You have to …','We\'re in the shop where my brother works.',
[['What does "pharmacy" mean?',['صيدلية','مخبز','مكتبة'],'صيدلية'],['This is the man ___ helps us.',['who','which','where'],'who'],['You ___ save your pocket money.',['have to','has to','haves to'],'have to']]],
[2,5,'🐢','Animals in Danger','الحيوانات المهددة',[['whale','حوت'],['dolphin','دولفين'],['shark','قرش'],['jellyfish','قنديل البحر'],['octopus','أخطبوط'],['turtle','سلحفاة']],'Past Continuous','was / were + verb-ing · What was … doing?','What was the shark doing? It was looking for small sea animals.',
[['What does "octopus" mean?',['أخطبوط','حوت','قرش'],'أخطبوط'],['The turtle ___ swimming in the sea.',['was','were','are'],'was'],['What ___ the dolphins doing?',['were','was','is'],'were']]],
[2,6,'🍎','Staying Healthy','الحفاظ على الصحة',[['headache','صداع'],['toothache','ألم أسنان'],['cough','سعال'],['dizzy','يشعر بالدوار'],['stomachache','ألم بطن'],['sore throat','التهاب حلق']],'Should / Shouldn\'t','You should … · You shouldn\'t … + verb','You should go to the doctor\'s! You shouldn\'t go to school!',
[['What does "dizzy" mean?',['يشعر بالدوار','جائع','سعيد'],'يشعر بالدوار'],['I\'ve got a toothache. You ___ see a dentist.',['should','shouldn\'t','should to'],'should'],['You ___ eat too many sweets.',['shouldn\'t','should','shoulds'],'shouldn\'t']]],
[2,7,'🎨','Let\'s Get Creative!','هيا نبدع',[['fridge','ثلاجة'],['kettle','غلاية'],['washing machine','غسالة'],['blender','خلّاط'],['toaster','محمّصة'],['vacuum cleaner','مكنسة كهربائية']],'Present Perfect with Ever','Have you ever …? Yes, I have. / No, I haven\'t.','Have you ever made chocolates?',
[['What does "washing machine" mean?',['غسالة','ثلاجة','غلاية'],'غسالة'],['Have you ever ___ a cake?',['made','make','makes'],'made'],['Has he ever decorated a box? Yes, he ___.',['has','have','does'],'has']]],
[2,8,'🌍','Into the Wild','في البرية',[['desert','صحراء'],['jungle','غابة استوائية'],['ocean','محيط'],['coast','ساحل'],['cave','كهف'],['stream','جدول ماء']],'Present Perfect & Past Simple · Zero Conditional','I\'ve been to … I went there … · If + present, present','I\'ve been to Italy. I went there last month.',
[['What does "cave" mean?',['كهف','ساحل','محيط'],'كهف'],['I ___ to Qatar. I went there a year ago.',['have been','has been','am been'],'have been'],['If it doesn\'t rain, the land ___ a desert.',['becomes','become yesterday','becoming'],'becomes']]]
];
var g5Term=1,g5Unit=0;
function g5Done(){return G5.filter(function(u){return [0,1,2].every(function(i){return ostate.fun['g5-u'+u[1]+'-'+i];});}).length;}
function g5Prog(){var el=root.getElementById('wG5Prog');if(el)el.textContent='🧡 Grade 5: أكملت '+g5Done()+' من 8 وحدات في الفصلين · كل تحدٍّ +5 نقاط';}
function g5Render(){
var tEl=root.getElementById('wG5Terms'),uEl=root.getElementById('wG5Units');
tEl.innerHTML='';uEl.innerHTML='';g5Prog();
[1,2].forEach(function(t){
var b=document.createElement('button');b.type='button';b.className='w-opt'+(t===g5Term?' right':'');
b.textContent=t===1?'📘 Term 1 · الفصل الأول':'📗 Term 2 · الفصل الثاني';
b.setAttribute('aria-expanded',t===g5Term?'true':'false');
b.addEventListener('click',function(){g5Term=t;g5Unit=0;root.getElementById('wG5Card').innerHTML='';g5Render();});
tEl.appendChild(b);});
G5.filter(function(u){return u[0]===g5Term;}).forEach(function(u){
var done=[0,1,2].every(function(i){return ostate.fun['g5-u'+u[1]+'-'+i];});
var b=document.createElement('button');b.type='button';b.className='w-opt'+(u[1]===g5Unit?' right':'');
b.innerHTML=u[2]+' Unit '+u[1]+' · '+u[3]+(done?' ✓':'')+'<br><small>'+u[4]+'</small>';
b.setAttribute('aria-expanded',u[1]===g5Unit?'true':'false');
b.addEventListener('click',function(){g5Unit=u[1];g5Render();g5Card(u);});
uEl.appendChild(b);});
}
function g5Card(u){
var card=root.getElementById('wG5Card');
card.innerHTML='<h3 dir="ltr" style="text-align:left">'+u[2]+' Unit '+u[1]+' · '+u[3]+' <span lang="ar" style="font-size:15px;color:#f47220">· '+u[4]+' · Term '+u[0]+'</span></h3>'+
'<p dir="ltr" style="text-align:left;font-weight:900">✏️ New Words · كلمات الوحدة — اضغط كلمة لتسمعها</p><div id="wG5Words"></div>'+
'<button type="button" class="w-opt" id="wG5Listen" dir="ltr">🔊 Listen · اسمع الكلمات والجملة</button>'+
'<div class="w-hint good" dir="ltr" style="text-align:left">📐 <b>'+u[6]+'</b><br>'+u[7]+'<br><i>“'+u[8]+'”</i></div>'+
'<p dir="ltr" style="text-align:left;font-weight:900">🎯 3 Challenges · ٣ تحديات (+5 ⭐ لكل تحدٍّ)</p><div id="wG5Quiz"></div>'+
'<button type="button" class="w-opt" id="wG5Open">Open Grade 5 · افتح الصف الخامس في المنصة</button>';
var wEl=root.getElementById('wG5Words');
u[5].forEach(function(w){
var b=document.createElement('button');b.type='button';b.className='w-chip2';b.dir='ltr';
b.innerHTML='🔊 '+w[0]+' <span lang="ar">· '+w[1]+'</span>';
b.addEventListener('click',function(){try{speechSynthesis.cancel();var x=new SpeechSynthesisUtterance(w[0]);x.lang='en-GB';x.rate=.9;speechSynthesis.speak(x);}catch(e){}});
wEl.appendChild(b);});
root.getElementById('wG5Listen').addEventListener('click',function(){
try{speechSynthesis.cancel();var x=new SpeechSynthesisUtterance(u[3]+'. '+u[5].map(function(w){return w[0];}).join(', ')+'. '+u[8]);
x.lang='en-GB';x.rate=.9;speechSynthesis.speak(x);}catch(e){}});
quiz(root.getElementById('wG5Quiz'),u[9],'g5-u'+u[1]);
root.getElementById('wG5Quiz').addEventListener('click',function(){setTimeout(function(){g5Prog();},50);});
root.getElementById('wG5Open').addEventListener('click',function(){enterApp('#/g5');});
card.scrollIntoView({behavior:'smooth',block:'nearest'});
}
g5Render();
})();
var EXAMPLES = ['he go to the market','i like oman','she play football in muscat','They  goes to the wadi','The falaj is beautiful.'];
var exEl = root.getElementById('wExamples');
EXAMPLES.forEach(function (e) {
var b = document.createElement('button');
b.type = 'button'; b.className = 'w-ex'; b.textContent = e;
b.addEventListener('click', function () { root.getElementById('wWriteTxt').value = e; });
exEl.appendChild(b);
});
ostate.write=ostate.write||{try:0,fixed:0,pending:0};
var wGoal=root.getElementById('wWriteGoal');wGoal.value=ostate.write.goal||'adjective';window.__eeWGoal=wGoal.value;
wGoal.addEventListener('change',function(){ostate.write.goal=wGoal.value;window.__eeWGoal=wGoal.value;omanSave(ostate);});
function wInfo(){root.getElementById('wWriteInfo').textContent='✍️ محاولاتي: '+ostate.write.try+' · أصلحت بنفسي: '+ostate.write.fixed+' · على جهازي فقط';}
wInfo();
root.querySelectorAll('[data-start]').forEach(function(b){b.addEventListener('click',function(){var ta=root.getElementById('wWriteTxt');ta.value=(ta.value.trim()?ta.value.replace(/\s+$/,'')+' ':'')+b.dataset.start;ta.focus();});});
root.getElementById('wWriteListen').addEventListener('click',function(){var v=root.getElementById('wWriteTxt').value.trim();if(v&&'speechSynthesis' in window){speechSynthesis.cancel();var u=new SpeechSynthesisUtterance(v);u.lang='en-GB';u.rate=0.9;speechSynthesis.speak(u);}});
root.getElementById('wWriteClear').addEventListener('click',function(){root.getElementById('wWriteTxt').value='';root.getElementById('wWriteOut').innerHTML='';root.getElementById('wWriteTxt').focus();});
root.getElementById('wWriteCheck').addEventListener('click',function(){
var s=root.getElementById('wWriteTxt').value;window.__eeWGoal=wGoal.value;
var hints=checkSentence(s),out=root.getElementById('wWriteOut');
var clean=hints[0]&&hints[0].indexOf('✅')===0,words=s.trim()?s.trim().split(/\s+/).length:0;
ostate.write.try++;
if(clean&&ostate.write.pending){ostate.write.fixed++;ostate.write.pending=0;}else if(!clean&&s.trim())ostate.write.pending=1;
omanSave(ostate);wInfo();
out.innerHTML='<div class="w-hint good">📝 كلماتك: '+words+' — '+(clean?'أحسنت يا بطل!':'محاولة جميلة، أصلح تلميحاً واحداً في كل مرة.')+'</div>'+hints.map(function(h){return '<div class="w-hint'+(h.indexOf('✅')===0?' good':'')+'">'+h+'</div>';}).join('');
if(clean&&!ostate.clean[s.trim().toLowerCase()]){ostate.clean[s.trim().toLowerCase()]=1;ostate.pts+=5;omanSave(ostate);showOmanPts();out.innerHTML+='<div class="w-hint good">⭐ +5 نقاط لكتابة جملة سليمة!</div>';}
if(!clean&&s.trim())out.innerHTML+='<div class="w-hint">💪 عدّل بنفسك ثم افحص مرة أخرى — أنبّه فقط ولا أكتب بدلاً منك.</div>';
});
renderPage();
root.querySelectorAll('.w-grade').forEach(function (btn) {
btn.addEventListener('click', function () { enterApp('#/g' + btn.dataset.grade); });
});
}
window.addEventListener('hashchange', function () {
if (isAppRoute() && host) { entered = true; host.remove(); host = null; document.documentElement.style.overflow = ''; addBackButton(); }
else if (!isAppRoute() && entered && !exploring && !host) { entered = false; showWelcome(2); }
});
function boot() { try { if (!isAppRoute() && !entered) showWelcome(1); } catch (e) { entered = true; if (host) { host.remove(); host = null; } document.documentElement.style.overflow = ''; } }
boot();
document.addEventListener('DOMContentLoaded', boot);
window.addEventListener('load', boot);
var tries = 0;
var heal = setInterval(function () {
tries++;
if (entered || isAppRoute() || tries > 40) { clearInterval(heal); return; }
if (!host || !document.body.contains(host)) { host = null; boot(); }
var home = document.getElementById('ee-home');
if (home) home.style.display = 'none';
if (host) host.style.zIndex = '2147483000';
}, 250);
})();
