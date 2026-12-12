import sys,os,subprocess; sys.path.insert(0,'/downloads/g8-short-tests/build')
from data import T
from models import M
from gen_print import CSS,pie,bars,optrows  # gen_print also refreshes combined html

B='/downloads/g8-short-tests/build'
def test_pages(t):
    n=t['n']; sv=t['survey']
    p1=f'''<div class="page">
 <div class="total">TOTAL<br><b>10</b></div>
 <h1 class="t">SHORT TEST {n}</h1>
 <div class="meta">Grade 8 | Semester One<br>English Language | 2026/2027</div>
 <div class="namecl">Name:..........................................&nbsp;&nbsp;&nbsp;&nbsp;Class: ...................</div>
 <div class="sech"><span class="n">1</span> <b>Grammar and Vocabulary (5 marks)</b></div>
 <div class="inst">Read the text. For each gap, choose the correct answer.</div>
 <div class="bubble">Shade the bubble &#9679; before A, B or C.</div>
 <div class="cloze">{t["text"]}</div>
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
    return p1+p2
def key_page(t):
    n=t['n']
    keys=''.join(f'<span><b>{i+1}. {"ABC"[a]}</b> ({t["q"][i][0][a]})</span>' for i,(_,a) in enumerate(t['q']))
    return f'''<div class="page"><div class="ak"><h1>Short Test {n} · Answer Key · <span dir="rtl">نموذج الإجابة</span></h1>
<div class="meta" style="text-align:center">Grade 8 | Semester One · English Language | 2026/2027</div>
<h2>1 · Grammar and Vocabulary</h2><div class="keys">{keys}</div>
<h2>2 · Writing · Model answer</h2><p>{M[n]}</p>
<div class="pfoot"><span class="l">Answer Key</span><span class="r">Short Test {n} - English Language</span><div class="prepared">Prepared by Yasser Hassan</div></div>
</div></div>'''
def html_doc(inner):
    return '<!DOCTYPE html><html><head><meta charset="utf-8"><style>'+CSS+'</style></head><body>'+inner+'</body></html>'
os.makedirs(f'{B}/pert',exist_ok=True)
for t in T:
    n='%02d'%t['n']
    open(f'{B}/pert/t{n}.html','w',encoding='utf-8').write(html_doc(test_pages(t)))
    open(f'{B}/pert/k{n}.html','w',encoding='utf-8').write(html_doc(key_page(t)))
    subprocess.run(['google-chrome','--headless','--disable-gpu','--no-sandbox',f'--print-to-pdf={B}/pert/g8-s1-short-test-{n}.pdf','--no-pdf-header-footer',f'{B}/pert/t{n}.html'],capture_output=True)
    subprocess.run(['google-chrome','--headless','--disable-gpu','--no-sandbox',f'--print-to-pdf={B}/pert/g8-s1-short-test-{n}-answer-key.pdf','--no-pdf-header-footer',f'{B}/pert/k{n}.html'],capture_output=True)
    print('test',n,'done')
