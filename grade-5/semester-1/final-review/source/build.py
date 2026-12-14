# -*- coding: utf-8 -*-
import html, json, subprocess, sys, os
from data import *
E=html.escape
L="abc"
OUT=sys.argv[1] if len(sys.argv)>1 else "out"
os.makedirs(OUT,exist_ok=True)

CSS="""
@page{size:A4;margin:16mm 14mm 18mm 14mm;
 @bottom-center{content:"Enjoy English with Yasser Hassan";font:9pt 'Noto Sans';color:#555}
 @bottom-right{content:counter(page);font:9pt 'Noto Sans';color:#555}}
@page cover{margin:0;@bottom-center{content:none}@bottom-right{content:none}}
*{box-sizing:border-box}
body{font-family:'Noto Sans','Noto Sans Arabic',sans-serif;font-size:10.5pt;color:#1b2a3a;line-height:1.4}
.ar{font-family:'Noto Sans Arabic',sans-serif;direction:rtl;unicode-bidi:embed}
h1{font-size:20pt;margin:0 0 4mm;color:#0b5c66}
h2{font-size:14pt;margin:5mm 0 2mm;color:#0b5c66;border-bottom:2px solid #f2a900;padding-bottom:1mm}
h3{font-size:11.5pt;margin:4mm 0 1.5mm;color:#9a5b00}
.pb{page-break-before:always}
.cover{page:cover;height:296mm;overflow:hidden;background:linear-gradient(160deg,#0b5c66,#14808c 60%,#f2a900);color:#fff;text-align:center;padding:55mm 20mm 0;break-after:page}
.cover h1{color:#fff;font-size:34pt;border:none}
.cover .t2{font-size:18pt;margin-top:4mm}.cover .by{margin-top:50mm;font-size:16pt}
.cover .box{margin:30mm auto 0;background:#fff;color:#1b2a3a;width:130mm;border-radius:6px;padding:6mm;text-align:left;font-size:12pt}
.line{border-bottom:1px solid #667;display:inline-block;width:80mm;height:5mm}
table{border-collapse:collapse;width:100%}
td,th{border:1px solid #9bb;padding:1.4mm 2.2mm;vertical-align:top}
th{background:#e4f3f4}
.vt td:nth-child(odd){width:21%}.vt td:nth-child(even){width:29%;text-align:right}
.g{background:#fff8e6;border-left:4px solid #f2a900;padding:2.5mm 3mm;margin:2mm 0;break-inside:avoid}
.g b{color:#0b5c66}.g i{display:block;margin-left:3mm;color:#333}
.q{margin:2.2mm 0;break-inside:avoid}
.opts{display:grid;grid-template-columns:repeat(3,1fr);gap:2mm;margin-left:6mm}
.opts span{white-space:nowrap}
.score{float:right;border:1.5px solid #0b5c66;border-radius:3px;padding:0 3mm;font-weight:bold;color:#0b5c66}
.pass{border:1px solid #9bb;background:#f7fcfc;padding:3mm;margin:2mm 0}
.wl{border-bottom:1px solid #889;height:7.5mm}
.key td{font-size:9.5pt}
.small{font-size:9pt;color:#444}
"""
def mcq_print(qs,start=1):
    o=""
    for i,q in enumerate(qs,start):
        o+=f'<div class="q"><b>{i}.</b> {E(q["q"])}<div class="opts">'+"".join(f'<span>{L[j]}) {E(x)}</span>' for j,x in enumerate(q["o"]))+'</div></div>'
    return o
def passage(r,qa_lines=True,numstart=1):
    o=f'<div class="pass"><b>{E(r["title"])}</b><br>{E(r["text"])}</div>'
    o+="<h3>True or False? Tick (✓) the correct box.</h3><table><tr><th>#</th><th>Sentence</th><th>True</th><th>False</th></tr>"
    for i,(s,a) in enumerate(r["tf"],numstart): o+=f'<tr><td>{i}</td><td>{E(s)}</td><td>☐</td><td>☐</td></tr>'
    o+="</table><h3>Answer the questions in full sentences.</h3>"
    n=numstart+len(r["tf"])
    for i,(q,a) in enumerate(r["qa"],n): o+=f'<div class="q"><b>{i}.</b> {E(q)}<div class="wl"></div></div>'
    return o
def vocab_table(v):
    rows=""
    for i in range(0,len(v),2):
        a=v[i];b=v[i+1] if i+1<len(v) else ("","")
        rows+=f'<tr><td>{E(a[0])}</td><td class="ar">{E(a[1])}</td><td>{E(b[0])}</td><td class="ar">{E(b[1])}</td></tr>'
    return f'<table class="vt">{rows}</table>'
def grammar(gs):
    o=""
    for t,rule,ex in gs:
        o+=f'<div class="g"><b>{E(t)}</b><br>{E(rule)}'+"".join(f"<i>• {E(e)}</i>" for e in ex)+"</div>"
    return o
def header(name):
    return f'<p class="small">Name: <span class="line"></span> &nbsp; Class: <span class="line" style="width:30mm"></span></p>'

def student_html():
    h=f'<html><head><meta charset="utf-8"><style>{CSS}</style></head><body>'
    h+=f'''<div class="cover"><h1>Final Review</h1><div class="t2">English Language · Grade 5 · Semester One</div><div class="t2">{YEAR}</div>
    <div class="box"><p>Name: ________________________</p><p>Class: ________________________</p><p>School: ________________________</p></div>
    <div class="by">Yasser Hassan</div><div style="margin-top:6mm;font-size:11pt">Based on Team Together Oman 5A: Welcome unit and Units 1–4</div></div>'''
    h+='<h1>How to use this review</h1><table><tr><th>Step</th><th>What to do</th></tr><tr><td>1</td><td>Learn the words of one unit. Cover the English and say it from the Arabic.</td></tr><tr><td>2</td><td>Read the grammar boxes. Say the example sentences aloud.</td></tr><tr><td>3</td><td>Do the practice pages. Check with the answer key.</td></tr><tr><td>4</td><td>Do Mock Test A and Mock Test B in 1½ hours. Mark yourself.</td></tr></table>'
    h+='<h2>My 7-day plan</h2><table><tr><th>Day</th><th>Study</th><th>Done</th></tr>'
    plan=["Welcome unit","Unit 1","Unit 2","Unit 3","Unit 4","Mock Test A + fix mistakes","Mock Test B + read all grammar boxes again"]
    for i,p in enumerate(plan,1): h+=f'<tr><td>{i}</td><td>{p}</td><td>☐</td></tr>'
    h+='</table><h2>Each mock test has 40 marks</h2><table><tr><th>Part</th><th>Marks</th></tr><tr><td>Listening</td><td>10</td></tr><tr><td>Grammar and Vocabulary</td><td>10</td></tr><tr><td>Reading</td><td>10</td></tr><tr><td>Writing</td><td>10</td></tr></table>'
    h+='<h2>My mock scores</h2><table><tr><th>Test</th><th>Listening /10</th><th>Gram+Voc /10</th><th>Reading /10</th><th>Writing /10</th><th>Total /40</th></tr><tr><td>A</td><td></td><td></td><td></td><td></td><td></td></tr><tr><td>B</td><td></td><td></td><td></td><td></td><td></td></tr></table>'
    for u in UNITS:
        label=u["name"]
        h+=f'<div class="pb"></div><h1>{label} · {E(u["sub"])} <span class="ar" style="font-size:13pt">({E(u["ar"])})</span></h1>{header(label)}<h2>1 · Words</h2>{vocab_table(u["vocab"])}'
        h+=f'<div class="pb"></div><h2>2 · Grammar</h2>{grammar(u["grammar"])}'
        h+=f'<div class="pb"></div><h2>3 · Practice A: choose the correct answer <span class="score">/ 10</span></h2>{mcq_print(u["mcq"])}'
        h+=f'<h2>4 · Practice B: reading <span class="score">/ 5</span></h2>{passage(u["read"])}'
        h+=f'<h2>5 · Practice C: writing <span class="score">/ 5</span></h2><p>{E(WRITING[u["id"]])}</p>'+'<div class="wl"></div>'*6
    for m in MOCKS:
        h+=f'<div class="pb"></div><h1>{m["name"]}</h1>{header(m["name"])}<p class="small">40 marks · 1½ hours · Listening 10 · Grammar and Vocabulary 10 · Reading 10 · Writing 10</p>'
        h+=f'<h2>Part 1 · Listening <span class="score">/ 10</span></h2><p class="small">Your teacher reads each text twice (the scripts are in the Answer Key).</p><h3>A. Listen and choose a, b or c. (5 marks)</h3>{mcq_print(m["listening"]["mcq"])}'
        h+='<h3>B. Listen and write one word in each gap. (5 marks)</h3>'
        for i,(s,a) in enumerate(m["listening"]["gaps"],6): h+=f'<div class="q"><b>{i}.</b> {E(s)}</div>'
        h+=f'<div class="pb"></div><h2>Part 2 · Grammar and Vocabulary <span class="score">/ 10</span></h2>{mcq_print(m["gv"])}'
        h+=f'<div class="pb"></div><h2>Part 3 · Reading <span class="score">/ 10</span></h2>{passage(m["read"])}'
        h+=f'<div class="pb"></div><h2>Part 4 · Writing <span class="score">/ 10</span></h2><p>{E(m["write"]["task"])}</p>'+'<div class="wl"></div>'*10
        h+='<p class="small">Check: 40 words or more · capital letters · full stops · linking words (and, but, because, so) · spelling</p>'
    h+='</body></html>'
    return h

def key_html():
    h=f'<html><head><meta charset="utf-8"><style>{CSS}</style></head><body>'
    h+=f'<h1>Final Review · Answer Key</h1><p>English Language · Grade 5 · Semester One · {YEAR} · Yasser Hassan</p>'
    def mk(qs,start=1):
        return "<table class='key'><tr>"+"".join(f"<th>{i}</th>" for i in range(start,start+len(qs)))+"</tr><tr>"+"".join(f"<td>{L[q['a']]}) {E(q['o'][q['a']])}</td>" for q in qs)+"</tr></table>"
    for u in UNITS:
        h+=f'<h2>{u["name"]} · {E(u["sub"])}</h2><h3>Practice A (1 mark each)</h3>'
        for chunk in (u["mcq"][:5],u["mcq"][5:]): pass
        h+="<table class='key'><tr><th>#</th><th>Answer</th><th>#</th><th>Answer</th></tr>"
        for i in range(5):
            a,b=u["mcq"][i],u["mcq"][i+5]
            h+=f"<tr><td>{i+1}</td><td>{L[a['a']]}) {E(a['o'][a['a']])}</td><td>{i+6}</td><td>{L[b['a']]}) {E(b['o'][b['a']])}</td></tr>"
        h+="</table><h3>Practice B: reading</h3><p>"+" ".join(f"{i}. {'True' if a else 'False'}" for i,(s,a) in enumerate(u['read']['tf'],1))+"</p>"
        n=len(u['read']['tf'])+1
        h+="".join(f"<p>{i}. {E(a)}</p>" for i,(q,a) in enumerate(u['read']['qa'],n))
    for m in MOCKS:
        h+=f'<div class="pb"></div><h2>{m["name"]}</h2><h3>Listening scripts (teacher reads twice)</h3>'
        h+="".join(f"<p class='small'>{E(s)}</p>" for s in m["listening"]["script"])+f"<p class='small'>{E(m['listening']['script2'])}</p>"
        h+="<h3>Part 1A (5)</h3>"+mk(m["listening"]["mcq"])
        h+="<h3>Part 1B (5)</h3><p>"+" · ".join(f"{i}. {E(a)}" for i,(s,a) in enumerate(m["listening"]["gaps"],6))+"</p>"
        h+="<h3>Part 2 Grammar and Vocabulary (10)</h3>"+mk(m["gv"][:5])+mk(m["gv"][5:],6)
        r=m["read"]
        h+="<h3>Part 3 Reading (10)</h3><p>"+" · ".join(f"{i}. {'True' if a else 'False'}" for i,(s,a) in enumerate(r['tf'],1))+"</p>"
        h+="".join(f"<p>{i}. {E(a)}</p>" for i,(q,a) in enumerate(r['qa'],6))
        h+=f"<h3>Part 4 Writing (10): marking guide and model</h3><p class='small'>Content 3 (all points covered) · Language 3 (correct tenses, linking words) · Organisation 2 · Spelling and punctuation 2. Accept any answer with these features.</p><div class='pass'>{E(m['write']['model'])}</div>"
    return h+"</body></html>"

def inter_html():
    data={"units":UNITS,"mocks":MOCKS,"writing":WRITING,"title":TITLE,"author":AUTHOR,"year":YEAR}
    tpl=open(os.path.join(os.path.dirname(os.path.abspath(__file__)),"interactive_template.html"),encoding="utf-8").read()
    return tpl.replace("/*DATA*/",json.dumps(data,ensure_ascii=False))

if __name__=="__main__":
    for name,fn in (("student",student_html),("key",key_html)):
        p=f"{OUT}/{name}.html"; open(p,"w",encoding="utf-8").write(fn())
    open(f"{OUT}/interactive.html","w",encoding="utf-8").write(inter_html())
    for name,pdf in (("student","Grade5_S1_Final_Review.pdf"),("key","Grade5_S1_Final_Review_Answer_Key.pdf")):
        subprocess.run(["google-chrome","--headless=new","--no-sandbox","--disable-gpu","--no-pdf-header-footer",f"--print-to-pdf={OUT}/{pdf}",f"file://{os.path.abspath(OUT)}/{name}.html"],check=True,capture_output=True)
