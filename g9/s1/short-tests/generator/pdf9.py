import re,json,os,subprocess,html,sys
src=open('/tmp/pdf/gen_pdf.py',encoding='utf-8').read().split('# ---- S1 Test 1')[0]
src=src.replace("Grade 8 | Semester {sem}","Grade 9 | Semester {sem}")
exec(src)
_IMG=IMG
def IMG(e):
    d=''.join(c for c in e if c.isdigit())
    if '\u20e3' in e and len(d)>1: return '<span style="font-size:20pt;font-weight:700;border:2px solid #333;border-radius:3mm;padding:0 3mm">'+d+'</span>'
    return _IMG(e)
sys.path.insert(0,'/tmp/g9')
from d9b import LI
CSS+='.opts .row span.o{width:21%!important}.opts{margin-left:6px}'
G='/tmp/media/g9/s1/short-tests'
DATA=json.load(open('/tmp/g9/data_s1.json'))
for n in range(1,6):
    d1,d2=DATA[str(n)]
    T='SHORT TEST 1 · SET %d'%n
    EXTRA=' · Pictures: Twemoji (CC-BY 4.0)'
    p1=f'<div class="page">{head(T,"One")}{NAME}{sec(1,"Listening (5 marks)")}<div class="inst">You will hear five short texts. Each text is read twice. For each question, choose the correct picture.</div><div class="bubble">Shade the bubble &#9679; before A, B or C.</div>'
    for i,x in enumerate(d1['L']):
        p1+=f'<div class="q"><b>{i+1}.</b> {E(x["q"])}</div><div class="pics">'+''.join(f'<div class="pic"><b>{"ABC"[k]}</b><div class="e">{IMG(o[0])}</div><div class="c">{E(o[1])}</div></div>' for k,o in enumerate(x['o']))+'</div>'
    p1+=f'<div class="scorebox">SCORE<br><b>&nbsp;&nbsp;/5</b></div>{foot(1,2,T)}</div>'
    p2=f'<div class="page">{sec(2,"Reading (5 marks)")}<div class="inst">Read the text. Then answer the questions with a few words.</div><div class="pt"><b>{E(d1["T"])}</b></div><div class="email" style="font-size:10.5pt;line-height:1.36">{E(d1["TX"])}</div>'
    p2+=''.join(f'<div class="ex" style="margin-top:4px"><b>{i+1}.</b> {E(q[0])}</div><div class="ans" style="height:6mm"></div>' for i,q in enumerate(d1['RQ']))
    p2+=f'<div class="scorebox">SCORE<br><b>&nbsp;&nbsp;/5</b></div>{foot(2,2,T)}</div>'
    k=f'<div class="page ak"><h1>Answer Key · {T}</h1><div class="meta" style="text-align:center">Grade 9 | Semester One | English Language | 2026/2027<br>Prepared by Yasser Hassan</div><h2>Listening</h2><div class="keys">'+''.join(f'<span><b>{i+1}. {"ABC"[x["a"]]}</b> ({E(x["o"][x["a"]][1])})</span>' for i,x in enumerate(d1['L']))+'</div><h2>Reading (short answers)</h2>'+''.join(f'<p><b>{i+1}.</b> {E(q[2])}</p>' for i,q in enumerate(d1['RQ']))+'<h2>Listening script (read each text twice)</h2><div class="script">'+''.join(f'<p><b>Number {i+1}.</b> {E(x[1])}</p>' for i,x in enumerate(LI[n]))+'</div></div>'
    os.makedirs(G+'/test1/pdf',exist_ok=True)
    pdf(doc([p1,p2]),f'{G}/test1/pdf/g9-s1-short-test1-set{n}.pdf'); pdf(doc([k]),f'{G}/test1/pdf/g9-s1-short-test1-set{n}-answer-key.pdf')
    EXTRA=''
    T='SHORT TEST 2 · SET %d'%n
    cl=re.sub(r'\{(\d)\}',lambda m:f'<b>({m.group(1)})</b> ........',E(d2['CL']))
    rows=''.join('<div class="row"><b class="l">%d.</b> '%(i+1)+''.join(f'<b>{"ABCD"[k]}</b> <span class="o">{E(w)}</span>' for k,w in enumerate(o[0]))+'</div>' for i,o in enumerate(d2['CO']))
    q1=f'<div class="page">{head(T,"One")}{NAME}{sec(1,"Grammar and Vocabulary (5 marks)")}<div class="inst">Read the text. For each gap, choose the correct answer.</div><div class="bubble">Shade the bubble &#9679; before A, B, C or D.</div><div class="cloze">{cl}</div><div class="opts">{rows}</div><div class="scorebox">SCORE<br><b>&nbsp;&nbsp;/5</b></div>{foot(1,2,T)}</div>'
    q2=f'<div class="page">{sec(2,"Writing (5 marks)")}<div class="inst">Write a narrative text of at least 100 words, following the instructions.<br>Your writing should be clear and well-organised.</div><div class="pt"><b>{E(d2["OP"])}</b></div><div class="wlines">'+'<div></div>'*17+f'</div><div class="scorebox">Score<br><b>&nbsp;&nbsp;/5</b></div>{foot(2,2,T)}</div>'
    kk=f'<div class="page ak"><h1>Answer Key · {T}</h1><div class="meta" style="text-align:center">Grade 9 | Semester One | English Language | 2026/2027<br>Prepared by Yasser Hassan</div><h2>Grammar and Vocabulary</h2><div class="keys">'+''.join(f'<span><b>{i+1}. {"ABCD"[o[1]]}</b> ({E(o[0][o[1]])})</span>' for i,o in enumerate(d2['CO']))+f'</div><h2>Writing: model narrative text</h2><p>{E(d2["OM"])}</p><p><b>Marking:</b> award an overall score out of 5 using the five-level rating scale (instructions covered, order of events, grammar and vocabulary range and accuracy).</p></div>'
    os.makedirs(G+'/test2/pdf',exist_ok=True)
    pdf(doc([q1,q2]),f'{G}/test2/pdf/g9-s1-short-test2-set{n}.pdf'); pdf(doc([kk]),f'{G}/test2/pdf/g9-s1-short-test2-set{n}-answer-key.pdf')
    print('done',n,flush=True)
