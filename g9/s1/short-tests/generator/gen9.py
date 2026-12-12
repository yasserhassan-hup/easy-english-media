import sys,json,os,re,random
sys.path.insert(0,'/tmp/g9')
from d9b import LI,RD,CL,NA
src=open('/tmp/s2/gen2.py',encoding='utf-8').read()
HEAD=src.split("HEAD='''")[1].split("'''")[0]
HEAD=HEAD.replace('</style>','.mp .s{background:#dbe9f6}.mp .p{background:#fdebd0}.mp .a{background:#dff2e4}.mp .e{background:#e8e0f5}.rt{font-size:14.5px;line-height:1.6;background:#f7f9fb;border-radius:10px;padding:10px 12px}.opts{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.opt{border:2px solid #c9d6e2;background:#fff;border-radius:12px;padding:8px 4px;text-align:center;font:inherit;cursor:pointer;color:inherit}.opt span{display:block;font-size:30px;line-height:1.2}.opt small{display:block;font-size:12px;color:#4a5b6c;margin-top:2px}.opt.sel{border-color:#1f4e79;background:#e8f0f7}.opt.ok{border-color:#1a9e54;background:#e5f7ec}.opt.bad{border-color:#d33;background:#fdeaea}.ch button{flex:1 1 40%}</style>')
ROOT='/tmp/media/g9/s1/short-tests'
FOOT='<div class="foot">© 2026 Easy English with Yasser Hassan. All rights reserved.<br><span lang="ar" dir="rtl">© 2026 Easy English with Yasser Hassan. جميع الحقوق محفوظة.</span></div>'
SCALE=[(5,"The story is lively and holds the reader's interest. All the instructions are covered with good detail. Events are in a clear order. Varied grammar and vocabulary, very accurate."),(4,"The story is interesting. Most instructions are covered with some detail. Generally well ordered. Good range of language and good accuracy."),(3,"The story is simple. Some instructions are missing or thin. Order is sometimes unclear. Limited language, fair accuracy."),(2,"The story is hard to follow. Few instructions are covered. Weak order. Very limited language and many errors."),(1,"Very little story. Almost no instructions covered. Hard to follow. Extremely limited language and serious errors.")]
TIP="<details><summary>How to write a narrative · <span lang='ar' dir='rtl'>كيف تكتب قصة</span></summary><table><tr><td>1</td><td><b>Setting.</b> Say when, where and who. One Saturday... / Last winter, I was...</td></tr><tr><td>2</td><td><b>Problem.</b> Something goes wrong or is unexpected. Suddenly... / Then I realised...</td></tr><tr><td>3</td><td><b>Action.</b> What you did, in order. First... / After that... / Finally...</td></tr><tr><td>4</td><td><b>Ending.</b> How it ended and how you felt. In the end... / I learned that...</td></tr></table></details>"
SC="<details><summary>How your writing is marked (5 levels) · <span lang='ar' dir='rtl'>كيف تُقيَّم كتابتك</span></summary><table>"+''.join("<tr><td>%d</td><td>%s</td></tr>"%r for r in SCALE)+"</table></details>"
def page(title,sub,pre,js):
    return HEAD.replace('__T__',title)+'<header><h1>'+title+'</h1><p>'+sub+'</p></header><main id="m"></main><script>'+pre+js+'</script></body></html>'
T1JS=r'''
const m=document.getElementById('m');const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ans=[];let done=false;
let h='<div class="card"><h2>1 · Listening (5 marks) <span lang="ar" dir="rtl">· الاستماع</span></h2><div class="tip">How to answer · Listen (you hear each text twice), then choose the picture. <span lang="ar" dir="rtl">استمع ثم اختر الصورة.</span></div>';
D.L.forEach((x,i)=>{h+='<div class="q"><b>'+(i+1)+'. '+esc(x.q)+'</b><audio controls preload="none" src="'+x.src+'"></audio><div class="opts">'+x.o.map((o,k)=>'<button class="opt" data-q="'+i+'" data-k="'+k+'"><span>'+o[0]+'</span><small>'+esc(o[1])+'</small></button>').join('')+'</div><div class="fb" id="lf'+i+'"></div></div>'});
h+='</div><div class="card"><h2>2 · Reading (5 marks) <span lang="ar" dir="rtl">· القراءة</span></h2><div class="tip">How to answer · Read the text. Answer each question with a few words. <span lang="ar" dir="rtl">اقرأ النص وأجب بكلمات قليلة.</span></div><p><b>'+esc(D.T)+'</b></p><div class="rt">'+esc(D.TX)+'</div>';
D.RQ.forEach((x,i)=>{h+='<div class="q"><b>'+(i+1)+'. '+esc(x[0])+'</b><input type="text" data-r="'+i+'" placeholder="Your answer" autocomplete="off"><div class="fb" id="b'+i+'"></div></div>'});
h+='</div><div class="row"><button class="btn" id="chk">Check · تحقق</button><button class="btn g" id="rst">Try again · أعد المحاولة</button></div><div class="score" id="sc"></div>'+FOOT;
m.innerHTML=h;
m.addEventListener('click',e=>{const b=e.target.closest('.opt');if(!b||done)return;const q=+b.dataset.q;ans[q]=+b.dataset.k;m.querySelectorAll('.opt[data-q="'+q+'"]').forEach(o=>o.classList.toggle('sel',o===b))});
document.getElementById('chk').onclick=()=>{done=true;let s=0;
D.L.forEach((x,i)=>{m.querySelectorAll('.opt[data-q="'+i+'"]').forEach((o,k)=>{o.classList.remove('sel');if(k===x.a)o.classList.add('ok');else if(k===ans[i])o.classList.add('bad')});const f=document.getElementById('lf'+i);if(ans[i]===x.a){s++;f.className='fb g';f.textContent='Correct ✓'}else{f.className='fb r';f.textContent='Answer: '+x.o[x.a][1]}});
D.RQ.forEach((x,i)=>{const inp=m.querySelector('input[data-r="'+i+'"]');const v=inp.value.toLowerCase();const f=document.getElementById('b'+i);const ok=v.trim()&&x[1].some(k=>v.includes(k));inp.classList.remove('ok','bad');if(ok){s++;inp.classList.add('ok');f.className='fb g';f.textContent='Correct ✓ · '+x[2]}else{inp.classList.add('bad');f.className='fb r';f.textContent='Model answer: '+x[2]}});
document.getElementById('sc').innerHTML='Your mark: '+s+' / 10 · <span lang="ar" dir="rtl">علامتك: '+s+' / ١٠</span><div style="font-size:12.5px;font-weight:400;color:#4a5b6c">Short answers are checked by key words. Your teacher may accept other correct answers.</div>'};
document.getElementById('rst').onclick=()=>{ans.length=0;done=false;m.querySelectorAll('.opt').forEach(o=>o.className='opt');m.querySelectorAll('input').forEach(i=>{i.value='';i.className=''});m.querySelectorAll('.fb').forEach(f=>f.textContent='');document.getElementById('sc').textContent='';m.querySelectorAll('audio').forEach(a=>{a.pause();a.currentTime=0})};
'''
T2JS=r'''
const m=document.getElementById('m');const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pick=[];let done=false;const NM={s:'Setting',p:'Problem',a:'Action',e:'Ending'};const ARM={s:'المكان والزمان',p:'المشكلة',a:'الحدث',e:'النهاية'};
function MODELBOX(){return '<details><summary>Model story with the parts in colour · <span lang="ar" dir="rtl">قصة نموذجية بالألوان</span></summary><p class="mp" style="font-size:14px;line-height:1.8">'+D.MP.map(p=>'<span class="'+p[0]+'">'+esc(p[1])+'</span>').join(' ')+'</p><div class="lg">'+D.MP.map(p=>'<b class="mp"><span class="'+p[0]+'">'+NM[p[0]]+' · <span lang="ar" dir="rtl">'+ARM[p[0]]+'</span></span></b>').join(' ')+'</div></details>'}
let txt=esc(D.CL).replace(/\{(\d)\}/g,(a,n)=>'<span class="g" id="g'+n+'">'+n+'</span>');
let h='<div class="card"><h2>1 · Grammar and vocabulary (5 marks) <span lang="ar" dir="rtl">· القواعد والمفردات</span></h2><div class="tip">How to answer · Read the text. Choose the best word or phrase for each gap. <span lang="ar" dir="rtl">اختر الكلمة المناسبة لكل فراغ.</span></div><div class="cl">'+txt+'</div>';
D.CO.forEach((o,i)=>{h+='<div class="q"><b>Gap '+(i+1)+'</b><div class="ch">'+o[0].map((w,k)=>'<button data-q="'+i+'" data-k="'+k+'">'+esc(w)+'</button>').join('')+'</div></div>'});
h+='</div><div class="card"><h2>2 · Narrative writing (5 marks) <span lang="ar" dir="rtl">· الكتابة السردية</span></h2><div class="tip">Write a narrative text. Follow the instructions. Write at least 100 words. Your writing should be clear and well organised. <span lang="ar" dir="rtl">اكتب نصًا سرديًا (قصة) لا يقل عن ١٠٠ كلمة.</span></div><p><b>'+esc(D.OP)+'</b></p><textarea id="w" placeholder="Write here"></textarea><div class="wc" id="wc">0 words</div><button class="btn g" id="mb">Show a model answer · نموذج إجابة</button><div class="model" id="mod">'+esc(D.OM)+'</div>'+MODELBOX()+TIP+SC+'</div><div class="row"><button class="btn" id="chk">Check grammar and vocabulary · تحقق</button><button class="btn g" id="rst">Try again · أعد المحاولة</button></div><div class="score" id="sc"></div>'+FOOT;
m.innerHTML=h;
const w=document.getElementById('w');w.oninput=()=>{const n=w.value.trim()?w.value.trim().split(/\s+/).length:0;const e=document.getElementById('wc');e.textContent=n+' words'+(n>=100?' ✓':' (aim for 100 or more)');e.style.color=n>=100?'#1a7a44':'#4a5b6c'};
document.getElementById('mb').onclick=()=>{document.getElementById('mod').style.display='block'};
m.addEventListener('click',e=>{const b=e.target.closest('.ch button');if(!b||done)return;const q=+b.dataset.q;pick[q]=+b.dataset.k;m.querySelectorAll('.ch button[data-q="'+q+'"]').forEach(o=>o.classList.toggle('sel',o===b));document.getElementById('g'+(q+1)).textContent=D.CO[q][0][pick[q]]});
document.getElementById('chk').onclick=()=>{done=true;let s=0;D.CO.forEach((o,i)=>{m.querySelectorAll('.ch button[data-q="'+i+'"]').forEach((b,k)=>{b.classList.remove('sel');if(k===o[1])b.classList.add('ok');else if(k===pick[i])b.classList.add('bad')});const g=document.getElementById('g'+(i+1));g.textContent=o[0][o[1]];if(pick[i]===o[1])s++});
document.getElementById('sc').innerHTML='Grammar and vocabulary: '+s+' / 5 · <span lang="ar" dir="rtl">'+s+' / ٥</span><div style="font-size:12.5px;font-weight:400;color:#4a5b6c">Writing: your teacher marks it out of 5 using the scale above.</div>'};
document.getElementById('rst').onclick=()=>{done=false;pick.length=0;m.querySelectorAll('.ch button').forEach(b=>b.className='');D.CO.forEach((o,i)=>document.getElementById('g'+(i+1)).textContent=i+1);document.getElementById('sc').textContent='';w.value='';w.oninput();document.getElementById('mod').style.display='none'};
'''
os.makedirs(ROOT+'/test1',exist_ok=True);os.makedirs(ROOT+'/test2',exist_ok=True)
DATA={}
for n in range(1,6):
    L=[]
    for i,(v,t,q,opts,a) in enumerate(LI[n]):
        r=(i+n)%3;o=opts[r:]+opts[:r];L.append(dict(q=q,o=o,a=(a-r)%3,src="audio/g9-s1-t1-set%d-q%d.mp3"%(n,i+1)))
    T,TX,RQ=RD[n]
    d1=dict(n=n,L=L,T=T,TX=TX,RQ=RQ)
    co=[]
    for i,(opts,a) in enumerate(CL[n][1]):
        r=(i+n)%4;o=opts[r:]+opts[:r];co.append([o,(a-r)%4])
    t,ttl=NA[n][0],NA[n][1]
    MP=[(p,tx) for p,tx in NA[n][2]];OM=' '.join(tx for p,tx in MP)
    d2=dict(n=n,CL=CL[n][0],CO=co,OP=NA[n][0]+' — '+NA[n][1] if False else NA[n][1],OM=OM,MP=MP,TT=NA[n][0])
    DATA[n]=(d1,d2)
    pre='const D='+json.dumps(d1,ensure_ascii=False)+';const FOOT='+json.dumps(FOOT)+';'
    sub='Listening and Reading · 10 marks · one period · Set %d · <span lang="ar" dir="rtl">اختبار قصير ١ · استماع وقراءة</span>'%n
    open(f'{ROOT}/test1/g9-s1-short-test1-set{n}.html','w',encoding='utf-8').write(page('Grade 9 · Semester 1 · Short Test 1',sub,pre,T1JS))
    pre='const D='+json.dumps(d2,ensure_ascii=False)+';const FOOT='+json.dumps(FOOT)+';const TIP='+json.dumps(TIP)+';const SC='+json.dumps(SC)+';'
    sub='Grammar, Vocabulary and Narrative Writing · 10 marks · one period · Set %d · <span lang="ar" dir="rtl">اختبار قصير ٢ · قواعد ومفردات وكتابة</span>'%n
    open(f'{ROOT}/test2/g9-s1-short-test2-set{n}.html','w',encoding='utf-8').write(page('Grade 9 · Semester 1 · Short Test 2',sub,pre,T2JS))
json.dump({str(k):v for k,v in DATA.items()},open('/tmp/g9/data_s1.json','w'),ensure_ascii=False)
open(ROOT+'/test1/LICENCE-AUDIO.txt','w').write(open('/tmp/media/g8/s1/short-tests/test1/LICENCE-AUDIO.txt').read())
print('ok')
