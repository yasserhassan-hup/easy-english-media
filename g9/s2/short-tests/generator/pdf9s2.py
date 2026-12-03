import re,json,os,subprocess,html,sys
src=open('/tmp/pdf/gen_pdf.py',encoding='utf-8').read().split('# ---- S1 Test 1')[0]
src=src.replace("Grade 8 | Semester {sem}","Grade 9 | Semester {sem}")
exec(src)
CSS+='.opts .row span.o{width:21%!important}.opts{margin-left:6px}.nt{margin:7px 0 7px 6px;font-size:12pt;line-height:1.6}.nt .g{display:inline-block;width:42mm;border-bottom:1px dotted #000}.rtx{font-size:10.5pt;line-height:1.35;margin:6px 0 1px;border:1px solid #000;padding:2mm 3mm}.ro{font-size:10.5pt;margin:2px 0 6px 14px}'
G='/tmp/media/g9/s2/short-tests'
DATA=json.load(open('/tmp/g9/data_s2.json'))
for n in range(1,6):
    d1,d2,script=DATA[str(n)]
    T='SHORT TEST 1 · SET %d'%n
    p1=f'<div class="page">{head(T,"Two")}{NAME}{sec(1,"Listening (5 marks)")}<div class="inst">You will hear a talk by one speaker. It is read twice. Listen and complete each note with one word, number or date.</div>'
    p1+=''.join(f'<div class="nt"><b>{i+1}.</b> {E(a)} <span class="g"></span> {E(c)}</div>' for i,(a,b,c,ac) in enumerate(d1['N']))
    p1+=f'<div class="scorebox">SCORE<br><b>&nbsp;&nbsp;/5</b></div>{foot(1,2,T)}</div>'
    p2=f'<div class="page">{sec(2,"Reading (5 marks)")}<div class="inst">Read each short text. Then choose the correct answer A, B or C.</div><div class="bubble">Shade the bubble &#9679; before A, B or C.</div>'
    for i,x in enumerate(d1['R']):
        p2+=f'<div class="rtx"><b>{i+1}.</b> {E(x["t"])}</div><div class="ex" style="margin-top:2px"><b>{E(x["q"])}</b></div><div class="ro">'+' &nbsp; '.join(f'<b>{"ABC"[k]}</b> {E(w)}' for k,w in enumerate(x['o']))+'</div>'
    p2+=f'<div class="scorebox">SCORE<br><b>&nbsp;&nbsp;/5</b></div>{foot(2,2,T)}</div>'
    k=f'<div class="page ak"><h1>Answer Key · {T}</h1><div class="meta" style="text-align:center">Grade 9 | Semester Two | English Language | 2026/2027<br>Prepared by Yasser Hassan</div><h2>Listening (notes)</h2>'+''.join(f'<p><b>{i+1}.</b> {E(b)} {('<span style="color:#555">(also accept: '+E(", ".join(x for x in ac if x!=b.lower().replace(chr(46),"")))+')</span>') if [x for x in ac if x!=b.lower().replace(chr(46),"")] else ''}</p>' for i,(a,b,c,ac) in enumerate(d1['N']))+'<h2>Reading</h2><div class="keys">'+''.join(f'<span><b>{i+1}. {"ABC"[x["a"]]}</b> ({E(x["o"][x["a"]])})</span>' for i,x in enumerate(d1['R']))+f'</div><h2>Listening script (read twice)</h2><div class="script"><p>{E(script)}</p></div></div>'
    os.makedirs(G+'/test1/pdf',exist_ok=True)
    pdf(doc([p1,p2]),f'{G}/test1/pdf/g9-s2-short-test1-set{n}.pdf'); pdf(doc([k]),f'{G}/test1/pdf/g9-s2-short-test1-set{n}-answer-key.pdf')
    T='SHORT TEST 2 · SET %d'%n
    cl=re.sub(r'\{(\d)\}',lambda m:f'<b>({m.group(1)})</b> ........',E(d2['CL']))
    rows=''.join('<div class="row"><b class="l">%d.</b> '%(i+1)+''.join(f'<b>{"ABCD"[k]}</b> <span class="o">{E(w)}</span>' for k,w in enumerate(o[0]))+'</div>' for i,o in enumerate(d2['CO']))
    q1=f'<div class="page">{head(T,"Two")}{NAME}{sec(1,"Grammar and Vocabulary (5 marks)")}<div class="inst">Read the text. For each gap, choose the correct answer.</div><div class="bubble">Shade the bubble &#9679; before A, B, C or D.</div><div class="cloze">{cl}</div><div class="opts">{rows}</div><div class="scorebox">SCORE<br><b>&nbsp;&nbsp;/5</b></div>{foot(1,2,T)}</div>'
    q2=f'<div class="page">{sec(2,"Writing (5 marks)")}<div class="inst">Write an evaluative text of at least 100 words.<br>Your writing should be clear and well-organised.</div><div class="pt"><b>{E(d2["OP"])}</b></div><div class="wlines">'+'<div></div>'*17+f'</div><div class="scorebox">Score<br><b>&nbsp;&nbsp;/5</b></div>{foot(2,2,T)}</div>'
    kk=f'<div class="page ak"><h1>Answer Key · {T}</h1><div class="meta" style="text-align:center">Grade 9 | Semester Two | English Language | 2026/2027<br>Prepared by Yasser Hassan</div><h2>Grammar and Vocabulary</h2><div class="keys">'+''.join(f'<span><b>{i+1}. {"ABCD"[o[1]]}</b> ({E(o[0][o[1]])})</span>' for i,o in enumerate(d2['CO']))+f'</div><h2>Writing: model evaluative text</h2><p>{E(d2["OM"])}</p><p><b>Marking:</b> award an overall score out of 5 using the five-level rating scale (opinion and support, organisation, grammar and vocabulary range and accuracy).</p></div>'
    os.makedirs(G+'/test2/pdf',exist_ok=True)
    pdf(doc([q1,q2]),f'{G}/test2/pdf/g9-s2-short-test2-set{n}.pdf'); pdf(doc([kk]),f'{G}/test2/pdf/g9-s2-short-test2-set{n}-answer-key.pdf')
    print('done',n,flush=True)
