import sys,json; sys.path.insert(0,'/downloads/g8-short-tests/build')
from data import T
data=[dict(n=t['n'],survey=list(t['survey']),text=t['text'],q=[dict(o=os,a=a) for os,a in t['q']],pie=t['pie'],bars=t['bars']) for t in T]
js=json.dumps(data,ensure_ascii=False)
head='''<!DOCTYPE html><html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Grade 8 Short Tests 1-10 | Easy English with Yasser Hassan</title>
<style>
*{box-sizing:border-box;font-family:Georgia,"Times New Roman",serif}
body{margin:0;background:#f2f5f9;color:#1c2733}
header{background:linear-gradient(125deg,#ff6a3d,#e8368f 48%,#7b3fe4);color:#fff;padding:18px 14px;text-align:center}
header h1{margin:0;font-size:22px}
header p{margin:6px 0 0;font-size:13px;opacity:.95}
nav{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;padding:12px 8px;background:#fff;border-bottom:1px solid #dfe6ee;position:sticky;top:0;z-index:5}
nav button{border:2px solid #7b3fe4;background:#fff;color:#7b2bbf;border-radius:20px;min-width:42px;padding:5px 10px;font-size:14px;cursor:pointer;font-weight:700}
nav button.on{background:#7b3fe4;color:#fff}
main{max-width:760px;margin:14px auto;padding:0 12px 60px}
.card{background:#fff;border-radius:14px;padding:16px;margin-bottom:14px;box-shadow:0 2px 8px #0001}
h2{font-size:17px;margin:2px 0 8px}
.meta{text-align:center;color:#445;font-size:13px;line-height:1.5}
.total{display:inline-block;border:1.5px solid #1c2733;padding:2px 10px;font-weight:700}
.cloze{line-height:2.1;font-size:16.5px;background:#fbfcfe;border:1px solid #e3e9f0;border-radius:10px;padding:10px 14px}
.gap{display:inline-block;border-bottom:2px solid #7b3fe4;min-width:70px;text-align:center;font-weight:700;color:#7b2bbf;padding:0 4px}
.gap.done{color:#1a9e54;border-color:#1a9e54}
.opts{display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 2px}
.opt{border:2px solid #c9d4e0;background:#fff;border-radius:10px;padding:6px 12px;font-size:15px;cursor:pointer;font-family:inherit}
.opt small{color:#8894a3;margin-right:4px;font-weight:700}
.opt.sel{border-color:#7b3fe4;background:#efe6ff}
.opt.ok{border-color:#1a9e54;background:#e5f7ec}
.opt.bad{border-color:#d33;background:#fdeaea}
.qn{font-weight:700;font-size:14.5px;margin-top:10px}
.actions{display:flex;gap:10px;margin-top:14px;flex-wrap:wrap}
.btn{border:0;border-radius:10px;padding:10px 18px;font-size:15px;cursor:pointer;font-weight:700;background:#7b3fe4;color:#fff;font-family:inherit}
.btn.ghost{background:#fff;color:#7b2bbf;border:2px solid #7b3fe4}
.score{font-size:16px;font-weight:700;margin-top:12px}
.charts{display:flex;flex-wrap:wrap;gap:18px}
.chart{flex:1;min-width:240px;text-align:center}
.chart h4{font-size:14px;min-height:34px;margin:0 0 8px}
.pie{width:130px;height:130px;border-radius:50%;margin:0 auto;border:1px solid #333}
.plegend{font-size:12px;display:inline-block;text-align:left;margin-top:8px}
.plegend i{display:inline-block;width:10px;height:10px;margin-right:5px;border:1px solid #333}
.bars{display:flex;align-items:flex-end;justify-content:center;gap:16px;height:150px;border-left:2px solid #333;border-bottom:2px solid #333;padding:0 8px}
.bar{width:44px;background:#9db2c8;border:1px solid #333;position:relative}
.bar b{position:absolute;top:-20px;left:0;right:0;font-size:12px}
.blabels{display:flex;justify-content:center;gap:16px;padding:0 8px}
.blabels div{width:44px;font-size:10.5px;line-height:1.15}
.survey{text-align:center;font-style:italic;color:#556;font-size:13px;margin-top:8px}
.note{background:#eef6ff;border:1px solid #b8d2ea;border-radius:10px;padding:8px 12px;font-size:13.5px;margin:10px 0}
footer{text-align:center;color:#8a98a8;font-size:12px;padding:14px}
</style></head><body>
<header><h1>Grade 8 · Semester One · Short Tests 1-10</h1><p>Interactive practice · <span dir="rtl">اختبارات قصيرة تفاعلية</span> · English Language 2026/2027</p></header>
<nav id="nav"></nav>
<main id="app"></main>
<footer>Prepared by Yasser Hassan · <span dir="rtl">إعداد ياسر حسن</span></footer>
<script>
var T='''+js+''';
'''
body='''
var PC=["#4a7fb5","#d2d7dd","#8a94a6"],cur=0,ans={},checked=false;
function pie(items){var tot=0,acc=0,segs=[];items.forEach(function(it){tot+=it[1]});
 for(var i=0;i<items.length;i++){var a0=acc/tot*360;acc+=items[i][1];segs.push(PC[i%3]+" "+a0.toFixed(1)+"deg "+(acc/tot*360).toFixed(1)+"deg")}
 var leg=items.map(function(it,i){return "<div><i style='background:"+PC[i%3]+"'></i>"+it[0]+" "+it[1]+"%</div>"}).join("");
 return "<div class='pie' style='background:conic-gradient("+segs.join(",")+")'></div><div class='plegend'>"+leg+"</div>"}
function bars(items){var bs=items.map(function(it){return "<div class='bar' style='height:"+(it[1]/100*150)+"px'><b>"+it[1]+"%</b></div>"}).join("");
 var ls=items.map(function(it){return "<div>"+it[0]+"</div>"}).join("");
 return "<div class='bars'>"+bs+"</div><div class='blabels'>"+ls+"</div>"}
function esc(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;")}
function renderNav(){document.getElementById("nav").innerHTML=T.map(function(t,i){return "<button class='"+(i==cur?"on":"")+"' onclick='go("+i+")'>Test "+t.n+"</button>"}).join("")}
function go(i){cur=i;ans={};checked=false;render();window.scrollTo(0,0)}
function pick(n,j){if(checked)return;ans[n]=j;render()}
function check(){checked=true;render()}
function again(){ans={};checked=false;render()}
function render(){var t=T[cur];
 var cl=esc(t.text).replace(/\\((\\d)\\) ____/g,function(m,n){var v=ans[+n];var txt=v==null?"("+n+") ____":"("+n+") "+t.q[n-1].o[v];return "<span class='gap"+(v!=null?" done":"")+"'>"+esc(txt)+"</span>"});
 var qs="";
 for(var i=0;i<t.q.length;i++){var n=i+1;
  qs+="<div class='qn'>"+n+".</div><div class='opts'>"+t.q[i].o.map(function(o,j){
   var c="opt";if(ans[n]===j)c+=" sel";if(checked&&j===t.q[i].a)c+=" ok";if(checked&&ans[n]===j&&j!==t.q[i].a)c+=" bad";
   return "<button class='"+c+"' onclick='pick("+n+","+j+")'><small>"+"ABC"[j]+"</small>"+esc(o)+"</button>"}).join("")+"</div>"}
 var sc=0;if(checked){for(var k=0;k<t.q.length;k++){if(ans[k+1]===t.q[k].a)sc++}}
 document.getElementById("app").innerHTML=
 "<div class='card'><div style='float:right' class='total'>TOTAL 10</div><h2>SHORT TEST "+t.n+"</h2><div class='meta'>Grade 8 | Semester One · English Language | 2026/2027</div></div>"
 +"<div class='card'><h2>1 · Grammar and Vocabulary (5 marks)</h2><div class='note'>Read the text. For each gap, choose the correct answer A, B or C. · <span dir='rtl'>اقرأ النص واختر الإجابة الصحيحة لكل فراغ.</span></div><div class='cloze'>"+cl+"</div>"+qs
 +"<div class='actions'><button class='btn' onclick='check()'>Check answers · <span dir='rtl'>تحقق</span></button><button class='btn ghost' onclick='again()'>Try again · <span dir='rtl'>حاول مرة أخرى</span></button></div>"
 +(checked?"<div class='score'>Your score · <span dir='rtl'>درجتك</span>: "+sc+" / 5</div>":"")
 +"</div>"
 +"<div class='card'><h2>2 · Writing (5 marks)</h2><div class='note'>Write a report including all the information in the diagrams below. Write at least 80 words. Your writing should be clear and well-organised. · <span dir='rtl'>اكتب تقريرًا يشمل جميع المعلومات في المخططين، ٨٠ كلمة على الأقل.</span></div><div class='charts'><div class='chart'><h4>"+esc(t.pie[0])+"</h4>"+pie(t.pie[1])+"</div><div class='chart'><h4>"+esc(t.bars[0])+"</h4>"+bars(t.bars[1])+"</div></div><div class='survey'>Survey of "+t.survey[0]+" students, aged "+t.survey[1]+" years.</div></div>";
 renderNav()}
render();
</script></body></html>'''
open('/downloads/g8-short-tests/build/interactive.html','w',encoding='utf-8').write(head+body)
print('interactive written')

# per-test interactive variants
import re
for i,t in enumerate(data):
    js1=json.dumps([t],ensure_ascii=False)
    h=head.replace("var T='''+js+''';","var T=PLACEHOLDER;")  # no-op safeguard
