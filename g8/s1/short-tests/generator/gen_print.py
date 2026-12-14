import sys; sys.path.insert(0,'/downloads/g8-short-tests/build')
from data import T
from models import M

CSS='''
@page{size:A4;margin:14mm 16mm}
*{box-sizing:border-box;-webkit-print-color-adjust:exact;print-color-adjust:exact}
body{font-family:"Times New Roman",Georgia,serif;font-size:12.5pt;color:#000;margin:0}
.page{page-break-after:always;position:relative;min-height:260mm}
.page:last-child{page-break-after:auto}
h1.t{font-size:15pt;letter-spacing:2px;text-align:center;margin:0 0 2px}
.meta{text-align:center;font-size:11.5pt;line-height:1.35}
.total{float:right;font-size:11pt;text-align:center}
.total b{display:block;border:1px solid #000;padding:2px 10px;font-size:12pt}
.namecl{margin:10px 0 6px;font-size:11.5pt}
.sech{font-size:12.5pt;margin:12px 0 4px}
.sech .n{display:inline-block;border:1.4px solid #000;border-radius:50%;width:20px;height:20px;line-height:18px;text-align:center;font-size:11pt;margin-right:6px}
.inst{font-size:11pt;margin:2px 0}
.bubble{font-size:11pt;margin:2px 0 10px}
.cloze{margin:8px 0 12px 34px;line-height:2.05;font-size:12.5pt;width:88%}
.opts{margin-left:14px;font-size:11.5pt;line-height:1.9}
.opts .row{white-space:nowrap}
.opts .row b{display:inline-block;width:14px}
.opts .row span.o{display:inline-block;width:29%;white-space:nowrap;overflow:visible}
.opts .row b.l{display:inline-block;width:18px;text-align:center}
.scorebox{float:right;border:1px solid #000;padding:2px 8px;font-size:11pt;text-align:center;margin-top:4px}
.pfoot{position:absolute;bottom:0;left:0;right:0;font-size:10pt;color:#000}
.pfoot .l{float:left}.pfoot .r{float:right}
.prepared{text-align:center;font-size:8.5pt;color:#666;font-family:Arial,sans-serif;clear:both;padding-top:2mm}
.charts{display:flex;gap:8mm;margin-top:6mm}
.chart{flex:1;text-align:center}
.chart h4{font-size:10.5pt;margin:0 0 3mm;font-weight:bold;min-height:9mm}
.pie{width:34mm;height:34mm;border-radius:50%;margin:0 auto;border:1px solid #000}
.plegend{font-size:8.5pt;margin-top:2mm;text-align:left;display:inline-block}
.plegend i{display:inline-block;width:8px;height:8px;margin-right:4px;border:1px solid #000}
.bars{display:flex;align-items:flex-end;justify-content:center;gap:5mm;height:38mm;border-left:1.4px solid #000;border-bottom:1.4px solid #000;padding:0 2mm}
.bar{width:11mm;background:#9db2c8;border:1px solid #000;position:relative}
.bar b{position:absolute;top:-5.5mm;left:0;right:0;font-size:8.5pt}
.blabels{display:flex;justify-content:center;gap:5mm;padding:0 2mm}
.blabels div{width:11mm;font-size:7.6pt;line-height:1.15}
.survey{text-align:center;font-size:9.5pt;margin-top:4mm;font-style:italic}
.wlines{margin-top:5mm}
.wlines div{border-bottom:1px dotted #999;height:7.5mm}
/* answer key */
.ak h1{font-size:16pt;text-align:center}
.ak h2{font-size:12.5pt;margin:10px 0 3px;border-bottom:1px solid #999}
.ak .keys{font-size:11pt;margin:2px 0 6px}
.ak .keys span{display:inline-block;margin-right:16px;white-space:nowrap}
.ak p{font-size:10.5pt;line-height:1.45;margin:3px 0;font-family:Arial,sans-serif}
'''
PIE_COLORS=['#4a7fb5','#d2d7dd','#8a94a6']
def pie(items):
    tot=sum(v for _,v in items); acc=0; segs=[]
    for i,(_,v) in enumerate(items):
        a0=acc/tot*360; acc+=v; a1=acc/tot*360
        segs.append(f'{PIE_COLORS[i%3]} {a0:.1f}deg {a1:.1f}deg')
    st=f'background:conic-gradient({",".join(segs)})'
    leg=''.join(f'<div><i style="background:{PIE_COLORS[i%3]}"></i>{k} {v}%</div>' for i,(k,v) in enumerate(items))
    return f'<div class="pie" style="{st}"></div><div class="plegend">{leg}</div>'
def bars(items):
    mx=max(v for _,v in items)
    bs=''.join(f'<div class="bar" style="height:{v/100*38:.1f}mm"><b>{v}%</b></div>' for _,v in items)
    ls=''.join(f'<div>{k}</div>' for k,_ in items)
    return f'<div class="bars">{bs}</div><div class="blabels">{ls}</div>'
def cloze(t):
    return t['text']
def optrows(t):
    out=[]
    for i,(os,a) in enumerate(t['q']):
        cells=''.join(f'<b>{"ABC"[k]}</b> <span class="o">{o}</span>' for k,o in enumerate(os))
        out.append(f'<div class="row"><b class="l">{i+1}.</b> {cells}</div>')
    return '\n'.join(out)
pages=[]
for t in T:
    n=t['n']; sv=t['survey']
    p1=f'''<div class="page">
 <div class="total">TOTAL<br><b>10</b></div>
 <h1 class="t">SHORT TEST {n}</h1>
 <div class="meta">Grade 8 | Semester One<br>English Language | 2026/2027</div>
 <div class="namecl">Name:..........................................&nbsp;&nbsp;&nbsp;&nbsp;Class: ...................</div>
 <div class="sech"><span class="n">1</span> <b>Grammar and Vocabulary (5 marks)</b></div>
 <div class="inst">Read the text. For each gap, choose the correct answer.</div>
 <div class="bubble">Shade the bubble &#9679; before A, B or C.</div>
 <div class="cloze">{cloze(t)}</div>
 <div class="opts">{optrows(t)}</div>
 <div class="scorebox">SCORE<br><b>&nbsp;&nbsp;/5</b></div>
 <div class="pfoot"><span class="l">Page 1 of 2</span><span class="r">Short Test {n} - English Language</span><div class="prepared">Prepared by Yasser Hassan</div></div>
</div>'''
    p2=f'''<div class="page">
 <div class="sech"><span class="n">2</span> <b>Writing (5 marks)</b></div>
 <div class="inst">Write a report including all the information in the diagrams below. Write at least 80 words.<br>Your writing should be clear and well-organised.</div>
 <div class="charts">
  <div class="chart"><h4>{t["pie"][0]}</h4>{pie(t["pie"][1])}</div>
  <div class="chart"><h4>{t["bars"][0]}</h4>{bars(t["bars"][1])}</div>
 </div>
 <div class="survey">Survey of {sv[0]} students, aged {sv[1]} years.</div>
 <div class="wlines"><div></div><div></div><div></div><div></div><div></div><div></div><div></div><div></div></div>
 <div class="scorebox">Score<br><b>&nbsp;&nbsp;/5</b></div>
 <div class="pfoot"><span class="l">Page 2 of 2</span><span class="r">Short Test {n} - English Language</span><div class="prepared">Prepared by Yasser Hassan</div></div>
</div>'''
    pages.append(p1); pages.append(p2)
tests_html='<!DOCTYPE html><html><head><meta charset="utf-8"><style>'+CSS+'</style></head><body>'+'\n'.join(pages)+'</body></html>'
open('/downloads/g8-short-tests/build/print-tests.html','w',encoding='utf-8').write(tests_html)

# answer key
ak=['<div class="ak"><h1>Answer Key · <span dir="rtl">نموذج الإجابة</span></h1><div class="meta" style="text-align:center">Grade 8 | Semester One · Short Tests 1-10 · English Language | 2026/2027<br>Prepared by Yasser Hassan</div>']
for t in T:
    n=t['n']
    keys=''.join(f'<span><b>{i+1}. {"ABC"[a]}</b> ({t["q"][i][0][a]})</span>' for i,(_,a) in enumerate(t['q']))
    ak.append(f'<h2>Short Test {n}</h2><div class="keys">{keys}</div><p><b>Model answer (Writing):</b> {M[n]}</p>')
ak.append('</div>')
# chunk answer key into pages of ~2 tests
akpages=[]
body=ak[0]
for i in range(1,len(ak)):
    body+=ak[i]
    if i%2==0: akpages.append(body+('</div>' if not body.endswith('</div>') else '')); body='<div class="ak">'
if body!='<div class="ak">': akpages.append(body+'</div>')
ak_html='<!DOCTYPE html><html><head><meta charset="utf-8"><style>'+CSS+'</style></head><body>'+'\n'.join(f'<div class="page">{p}</div>' for p in akpages)+'</body></html>'
open('/downloads/g8-short-tests/build/answer-key.html','w',encoding='utf-8').write(ak_html)
print('print html written')
