import sys,json,os,re
sys.path.insert(0,'/tmp/g9')
from d9e import LM,SR,CL2,EV
g2=open('/tmp/s2/gen2.py',encoding='utf-8').read()
pre=g2.split("T1JS=r'''")[0]
pre=pre.replace("from data2 import S\n","").replace("ROOT='/tmp/media/g8/s2/short-tests'","ROOT='/tmp/media/g9/s2/short-tests'")
exec(pre)
HEAD=HEAD.replace('</style>','.opts{display:grid;gap:8px}.ch button{flex:1 1 40%}.gapin{display:inline-block;width:46%;min-width:120px;padding:6px 8px;border-radius:8px;border:2px solid #c9d6e2;font:inherit}.gapin.ok{border-color:#1a9e54;background:#e5f7ec}.gapin.bad{border-color:#d33;background:#fdeaea}.note{padding:8px 0;border-top:1px solid #e4eaf0;font-size:15px;line-height:2}.rt{font-size:14.5px;line-height:1.55;background:#f7f9fb;border-radius:8px;padding:8px 10px;margin:6px 0}</style>')
T2JS=g2.split("T2JS=r'''")[1].split("'''")[0]
T2JS=T2JS.replace('٨٠ كلمة','١٠٠ كلمة').replace('at least 80 words','at least 100 words').replace('n>=80','n>=100').replace('aim for 80 or more','aim for 100 or more')
T2JS=T2JS.replace("const m=document.getElementById('m');","const m=document.getElementById('m');const SCALE=TIP+SC;",1)
T1JS=r'''
const m=document.getElementById('m');const esc=s=>s.replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const pick=[];let done=false;const norm=s=>s.toLowerCase().replace(/[.,!]/g,'').replace(/^the /,'').replace(/\s+/g,' ').trim();
let h='<div class="card"><h2>1 · Listening (5 marks) <span lang="ar" dir="rtl">· الاستماع</span></h2><div class="tip">How to answer · Listen to the talk (you hear it twice). Complete each note with one word, number or date. <span lang="ar" dir="rtl">استمع وأكمل كل ملاحظة بكلمة أو رقم أو تاريخ.</span></div><audio controls preload="none" src="'+D.src+'"></audio>';
D.N.forEach((x,i)=>{h+='<div class="note"><b>'+(i+1)+'.</b> '+esc(x[0])+' <input class="gapin" type="text" data-n="'+i+'" autocomplete="off" placeholder="..."> '+esc(x[2])+'<div class="fb" id="a'+i+'"></div></div>'});
h+='</div><div class="card"><h2>2 · Reading (5 marks) <span lang="ar" dir="rtl">· القراءة</span></h2><div class="tip">How to answer · Read each short text and choose the correct answer. <span lang="ar" dir="rtl">اقرأ كل نص قصير واختر الإجابة الصحيحة.</span></div>';
D.R.forEach((x,i)=>{h+='<div class="q"><div class="rt"><b>'+(i+1)+'.</b> '+esc(x.t)+'</div><b>'+esc(x.q)+'</b><div class="ch">'+x.o.map((w,k)=>'<button data-q="'+i+'" data-k="'+k+'">'+esc(w)+'</button>').join('')+'</div><div class="fb" id="b'+i+'"></div></div>'});
h+='</div><div class="row"><button class="btn" id="chk">Check · تحقق</button><button class="btn g" id="rst">Try again · أعد المحاولة</button></div><div class="score" id="sc"></div>'+FOOT;
m.innerHTML=h;
m.addEventListener('click',e=>{const b=e.target.closest('.ch button');if(!b||done)return;const q=+b.dataset.q;pick[q]=+b.dataset.k;m.querySelectorAll('.ch button[data-q="'+q+'"]').forEach(o=>o.classList.toggle('sel',o===b))});
document.getElementById('chk').onclick=()=>{done=true;let s=0;
D.N.forEach((x,i)=>{const inp=m.querySelector('input[data-n="'+i+'"]');const f=document.getElementById('a'+i);inp.classList.remove('ok','bad');if(x[3].includes(norm(inp.value))){s++;inp.classList.add('ok');f.className='fb g';f.textContent='Correct ✓'}else{inp.classList.add('bad');f.className='fb r';f.textContent='Answer: '+x[1]}});
D.R.forEach((x,i)=>{m.querySelectorAll('.ch button[data-q="'+i+'"]').forEach((b,k)=>{b.classList.remove('sel');if(k===x.a)b.classList.add('ok');else if(k===pick[i])b.classList.add('bad')});const f=document.getElementById('b'+i);if(pick[i]===x.a){s++;f.className='fb g';f.textContent='Correct ✓'}else{f.className='fb r';f.textContent='Answer: '+x.o[x.a]}});
document.getElementById('sc').innerHTML='Your mark: '+s+' / 10 · <span lang="ar" dir="rtl">علامتك: '+s+' / ١٠</span><div style="font-size:12.5px;font-weight:400;color:#4a5b6c">Notes are checked against the expected answer. Your teacher may accept other correct spellings or forms.</div>'};
document.getElementById('rst').onclick=()=>{pick.length=0;done=false;m.querySelectorAll('.ch button').forEach(b=>b.className='');m.querySelectorAll('input').forEach(i=>{i.value='';i.className='gapin'});m.querySelectorAll('.fb').forEach(f=>f.textContent='');document.getElementById('sc').textContent='';m.querySelectorAll('audio').forEach(a=>{a.pause();a.currentTime=0})};
'''
NW={'one':'1','two':'2','three':'3','four':'4','five':'5','six':'6','seven':'7','eight':'8','nine':'9','ten':'10','twelve':'12','thirty':'30','forty':'40'}
ORD={'fifth':'5th','twentieth':'20th'}
def acc(a):
    a0=a.lower().replace('.','');s={a0}
    if a0 in NW:s.add(NW[a0])
    if a0=='fifth of july':s|={'5th of july','5 july','5th july','july 5','july 5th'}
    if a0=='the twentieth of may':s|={'twentieth of may','20th of may','20 may','20th may','may 20','may 20th'}
    if a0=='six o\'clock':s|={"6 o'clock".replace("'",'\''),'6','six',"6:00","6.00"}
    if a0=='seven thirty':s|={'7:30','7.30','7 30','half past seven','730'}
    if a0=='a thousand':s|={'1000','1,000','one thousand','thousand'}
    if a0=='clay pots':s|={'pots','clay pot','pot'}
    s=set(re.sub(r'^the ','',re.sub(r'\s+',' ',x.replace('.','').replace(',',''))) for x in s)
    s={x.replace("'",'\'') for x in s}
    return sorted(s)
sc="<details><summary>How your writing is marked (5 levels) · <span lang='ar' dir='rtl'>كيف تُقيَّم كتابتك</span></summary><table>"+''.join('<tr><td>%d</td><td>%s</td></tr>'%r for r in SCALE)+'</table></details>'
os.makedirs(ROOT+'/test1',exist_ok=True);os.makedirs(ROOT+'/test2',exist_ok=True)
DATA={}
for n in range(1,6):
    v,t,notes=LM[n]
    N=[[a,b,c,acc(b)] for a,b,c in notes]
    R=[]
    for i,(tx,q,o) in enumerate(SR[n]):
        r=(i+n)%3;o2=o[r:]+o[:r];R.append(dict(t=tx,q=q,o=o2,a=(0-r)%3))
    d1=dict(n=n,src='audio/g9-s2-t1-set%d.mp3'%n,N=N,R=R)
    co=[]
    for i,(opts,a) in enumerate(CL2[n][1]):
        r=(i+n)%4;o=opts[r:]+opts[:r];co.append([o,(a-r)%4])
    OM=' '.join(tx for p,tx in EV[n][1]);MP=[(p,tx) for p,tx in EV[n][1]]
    d2=dict(n=n,CL=CL2[n][0],CO=co,OP=EV[n][0],OM=OM,MP=MP)
    DATA[n]=(d1,d2,t)
    pre1='const D='+json.dumps(d1,ensure_ascii=False)+';const FOOT='+json.dumps(FOOT)+';'
    sub='Listening and Reading · 10 marks · one period · Set %d · <span lang="ar" dir="rtl">اختبار قصير ١ · استماع وقراءة</span>'%n
    open(f'{ROOT}/test1/g9-s2-short-test1-set{n}.html','w',encoding='utf-8').write(page('Grade 9 · Semester 2 · Short Test 1',sub,pre1,T1JS))
    pre2='const D='+json.dumps(d2,ensure_ascii=False)+';const FOOT='+json.dumps(FOOT)+';const TIP='+json.dumps(TIP)+';const SC='+json.dumps(sc)+';'
    sub='Grammar, Vocabulary and Evaluative Writing · 10 marks · one period · Set %d · <span lang="ar" dir="rtl">اختبار قصير ٢ · قواعد ومفردات وكتابة</span>'%n
    open(f'{ROOT}/test2/g9-s2-short-test2-set{n}.html','w',encoding='utf-8').write(page('Grade 9 · Semester 2 · Short Test 2',sub,pre2,T2JS))
json.dump({str(k):v for k,v in DATA.items()},open('/tmp/g9/data_s2.json','w'),ensure_ascii=False)
open(ROOT+'/test1/LICENCE-AUDIO.txt','w').write(open('/tmp/media/g8/s1/short-tests/test1/LICENCE-AUDIO.txt').read())
print('ok')
