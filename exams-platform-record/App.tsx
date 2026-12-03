import React, { useState } from 'react';
import welcome from './photos/welcome.jpg';

const BASE = 'https://yasserhassan-hup.github.io/easy-english-media/';
type Exam = { grade: number; sem: number; shelf: 'official' | 'practice' | 'short'; title: string; ar: string; marks?: number; time?: string; audio: boolean; year?: string; note?: string; href: string; compact?: boolean; group?: string };

const EXAMS: Exam[] = [
    { grade: 11, sem: 1, shelf: 'official', title: 'Core Semester 1 · ministry shape', ar: 'امتحان تفاعلي بهيكل الوزارة، أسئلة جديدة', marks: 60, time: '2.5 h', audio: true, year: '2025/26 · First Session', note: 'Rebuilt with all-new questions in the same structure', href: BASE + 'grade-11/semester-1/practice-exam/g11-core-s1-practice-exam-interactive-v2-preview.html' },
    { grade: 5, sem: 1, shelf: 'official', title: 'Semester 1 · ministry shape', ar: 'امتحان تفاعلي بهيكل الوزارة، أسئلة جديدة', marks: 40, time: '1.5 h', audio: false, year: '2024/25 · First Session', note: 'Rebuilt with all-new questions in the same structure', href: BASE + 'grade-5/semester-1/practice-exam/g5-s1-practice-exam-interactive.html' },
    { grade: 5, sem: 1, shelf: 'practice', title: 'Final review · Welcome unit and Units 1-4', ar: 'مراجعة نهائية تفاعلية', audio: false, note: 'Our own questions, auto-marked', href: BASE + 'grade-5/semester-1/final-review/Grade5_S1_Final_Review_Interactive.html' },
    { grade: 8, sem: 2, shelf: 'short', title: 'Set 1', ar: '', audio: true, compact: true, group: 's2t1', href: BASE + 'g8/s2/short-tests/test1/g8-s2-short-test1-set1.html' },
    { grade: 8, sem: 2, shelf: 'short', title: 'Set 2', ar: '', audio: true, compact: true, group: 's2t1', href: BASE + 'g8/s2/short-tests/test1/g8-s2-short-test1-set2.html' },
    { grade: 8, sem: 2, shelf: 'short', title: 'Set 3', ar: '', audio: true, compact: true, group: 's2t1', href: BASE + 'g8/s2/short-tests/test1/g8-s2-short-test1-set3.html' },
    { grade: 8, sem: 2, shelf: 'short', title: 'Set 4', ar: '', audio: true, compact: true, group: 's2t1', href: BASE + 'g8/s2/short-tests/test1/g8-s2-short-test1-set4.html' },
    { grade: 8, sem: 2, shelf: 'short', title: 'Set 5', ar: '', audio: true, compact: true, group: 's2t1', href: BASE + 'g8/s2/short-tests/test1/g8-s2-short-test1-set5.html' },
    { grade: 8, sem: 2, shelf: 'short', title: 'Set 1', ar: '', audio: false, compact: true, group: 's2t2', href: BASE + 'g8/s2/short-tests/test2/g8-s2-short-test2-set1.html' },
    { grade: 8, sem: 2, shelf: 'short', title: 'Set 2', ar: '', audio: false, compact: true, group: 's2t2', href: BASE + 'g8/s2/short-tests/test2/g8-s2-short-test2-set2.html' },
    { grade: 8, sem: 2, shelf: 'short', title: 'Set 3', ar: '', audio: false, compact: true, group: 's2t2', href: BASE + 'g8/s2/short-tests/test2/g8-s2-short-test2-set3.html' },
    { grade: 8, sem: 2, shelf: 'short', title: 'Set 4', ar: '', audio: false, compact: true, group: 's2t2', href: BASE + 'g8/s2/short-tests/test2/g8-s2-short-test2-set4.html' },
    { grade: 8, sem: 2, shelf: 'short', title: 'Set 5', ar: '', audio: false, compact: true, group: 's2t2', href: BASE + 'g8/s2/short-tests/test2/g8-s2-short-test2-set5.html' },
    { grade: 8, sem: 1, shelf: 'short', title: 'Set 1', ar: '', audio: true, compact: true, group: 't1', href: BASE + 'g8/s1/short-tests/test1/g8-s1-short-test1-set1.html' },
    { grade: 8, sem: 1, shelf: 'short', title: 'Set 2', ar: '', audio: true, compact: true, group: 't1', href: BASE + 'g8/s1/short-tests/test1/g8-s1-short-test1-set2.html' },
    { grade: 8, sem: 1, shelf: 'short', title: 'Set 3', ar: '', audio: true, compact: true, group: 't1', href: BASE + 'g8/s1/short-tests/test1/g8-s1-short-test1-set3.html' },
    { grade: 8, sem: 1, shelf: 'short', title: 'Set 4', ar: '', audio: true, compact: true, group: 't1', href: BASE + 'g8/s1/short-tests/test1/g8-s1-short-test1-set4.html' },
    { grade: 8, sem: 1, shelf: 'short', title: 'Set 5', ar: '', audio: true, compact: true, group: 't1', href: BASE + 'g8/s1/short-tests/test1/g8-s1-short-test1-set5.html' },
    { grade: 8, sem: 1, shelf: 'short', title: 'Test 2 practice · all 10 in one page', ar: 'الاختبارات القصيرة العشرة في صفحة واحدة', audio: false, href: BASE + 'g8/s1/short-tests/interactive/g8-s1-short-tests-all-interactive.html' },
    { grade: 8, sem: 1, shelf: 'short', title: 'Test 1', ar: '', audio: false, compact: true, group: 'p', href: BASE + 'g8/s1/short-tests/interactive/g8-s1-short-test-01-interactive.html' },
    { grade: 8, sem: 1, shelf: 'short', title: 'Test 2', ar: '', audio: false, compact: true, group: 'p', href: BASE + 'g8/s1/short-tests/interactive/g8-s1-short-test-02-interactive.html' },
    { grade: 8, sem: 1, shelf: 'short', title: 'Test 3', ar: '', audio: false, compact: true, group: 'p', href: BASE + 'g8/s1/short-tests/interactive/g8-s1-short-test-03-interactive.html' },
    { grade: 8, sem: 1, shelf: 'short', title: 'Test 4', ar: '', audio: false, compact: true, group: 'p', href: BASE + 'g8/s1/short-tests/interactive/g8-s1-short-test-04-interactive.html' },
    { grade: 8, sem: 1, shelf: 'short', title: 'Test 5', ar: '', audio: false, compact: true, group: 'p', href: BASE + 'g8/s1/short-tests/interactive/g8-s1-short-test-05-interactive.html' },
    { grade: 8, sem: 1, shelf: 'short', title: 'Test 6', ar: '', audio: false, compact: true, group: 'p', href: BASE + 'g8/s1/short-tests/interactive/g8-s1-short-test-06-interactive.html' },
    { grade: 8, sem: 1, shelf: 'short', title: 'Test 7', ar: '', audio: false, compact: true, group: 'p', href: BASE + 'g8/s1/short-tests/interactive/g8-s1-short-test-07-interactive.html' },
    { grade: 8, sem: 1, shelf: 'short', title: 'Test 8', ar: '', audio: false, compact: true, group: 'p', href: BASE + 'g8/s1/short-tests/interactive/g8-s1-short-test-08-interactive.html' },
    { grade: 8, sem: 1, shelf: 'short', title: 'Test 9', ar: '', audio: false, compact: true, group: 'p', href: BASE + 'g8/s1/short-tests/interactive/g8-s1-short-test-09-interactive.html' },
    { grade: 8, sem: 1, shelf: 'short', title: 'Test 10', ar: '', audio: false, compact: true, group: 'p', href: BASE + 'g8/s1/short-tests/interactive/g8-s1-short-test-10-interactive.html' },
    { grade: 9, sem: 1, shelf: 'short', title: 'Set 1', ar: '', audio: true, compact: true, group: 'g9s1t1', href: BASE + 'g9/s1/short-tests/test1/g9-s1-short-test1-set1.html' },
    { grade: 9, sem: 1, shelf: 'short', title: 'Set 2', ar: '', audio: true, compact: true, group: 'g9s1t1', href: BASE + 'g9/s1/short-tests/test1/g9-s1-short-test1-set2.html' },
    { grade: 9, sem: 1, shelf: 'short', title: 'Set 3', ar: '', audio: true, compact: true, group: 'g9s1t1', href: BASE + 'g9/s1/short-tests/test1/g9-s1-short-test1-set3.html' },
    { grade: 9, sem: 1, shelf: 'short', title: 'Set 4', ar: '', audio: true, compact: true, group: 'g9s1t1', href: BASE + 'g9/s1/short-tests/test1/g9-s1-short-test1-set4.html' },
    { grade: 9, sem: 1, shelf: 'short', title: 'Set 5', ar: '', audio: true, compact: true, group: 'g9s1t1', href: BASE + 'g9/s1/short-tests/test1/g9-s1-short-test1-set5.html' },
    { grade: 9, sem: 1, shelf: 'short', title: 'Set 1', ar: '', audio: false, compact: true, group: 'g9s1t2', href: BASE + 'g9/s1/short-tests/test2/g9-s1-short-test2-set1.html' },
    { grade: 9, sem: 1, shelf: 'short', title: 'Set 2', ar: '', audio: false, compact: true, group: 'g9s1t2', href: BASE + 'g9/s1/short-tests/test2/g9-s1-short-test2-set2.html' },
    { grade: 9, sem: 1, shelf: 'short', title: 'Set 3', ar: '', audio: false, compact: true, group: 'g9s1t2', href: BASE + 'g9/s1/short-tests/test2/g9-s1-short-test2-set3.html' },
    { grade: 9, sem: 1, shelf: 'short', title: 'Set 4', ar: '', audio: false, compact: true, group: 'g9s1t2', href: BASE + 'g9/s1/short-tests/test2/g9-s1-short-test2-set4.html' },
    { grade: 9, sem: 1, shelf: 'short', title: 'Set 5', ar: '', audio: false, compact: true, group: 'g9s1t2', href: BASE + 'g9/s1/short-tests/test2/g9-s1-short-test2-set5.html' },
    { grade: 9, sem: 2, shelf: 'short', title: 'Set 1', ar: '', audio: true, compact: true, group: 'g9s2t1', href: BASE + 'g9/s2/short-tests/test1/g9-s2-short-test1-set1.html' },
    { grade: 9, sem: 2, shelf: 'short', title: 'Set 2', ar: '', audio: true, compact: true, group: 'g9s2t1', href: BASE + 'g9/s2/short-tests/test1/g9-s2-short-test1-set2.html' },
    { grade: 9, sem: 2, shelf: 'short', title: 'Set 3', ar: '', audio: true, compact: true, group: 'g9s2t1', href: BASE + 'g9/s2/short-tests/test1/g9-s2-short-test1-set3.html' },
    { grade: 9, sem: 2, shelf: 'short', title: 'Set 4', ar: '', audio: true, compact: true, group: 'g9s2t1', href: BASE + 'g9/s2/short-tests/test1/g9-s2-short-test1-set4.html' },
    { grade: 9, sem: 2, shelf: 'short', title: 'Set 5', ar: '', audio: true, compact: true, group: 'g9s2t1', href: BASE + 'g9/s2/short-tests/test1/g9-s2-short-test1-set5.html' },
    { grade: 9, sem: 2, shelf: 'short', title: 'Set 1', ar: '', audio: false, compact: true, group: 'g9s2t2', href: BASE + 'g9/s2/short-tests/test2/g9-s2-short-test2-set1.html' },
    { grade: 9, sem: 2, shelf: 'short', title: 'Set 2', ar: '', audio: false, compact: true, group: 'g9s2t2', href: BASE + 'g9/s2/short-tests/test2/g9-s2-short-test2-set2.html' },
    { grade: 9, sem: 2, shelf: 'short', title: 'Set 3', ar: '', audio: false, compact: true, group: 'g9s2t2', href: BASE + 'g9/s2/short-tests/test2/g9-s2-short-test2-set3.html' },
    { grade: 9, sem: 2, shelf: 'short', title: 'Set 4', ar: '', audio: false, compact: true, group: 'g9s2t2', href: BASE + 'g9/s2/short-tests/test2/g9-s2-short-test2-set4.html' },
    { grade: 9, sem: 2, shelf: 'short', title: 'Set 5', ar: '', audio: false, compact: true, group: 'g9s2t2', href: BASE + 'g9/s2/short-tests/test2/g9-s2-short-test2-set5.html' },
];

const pdfOf = (e: Exam) => e.href.replace('/interactive/', '/print/').replace('-interactive.html', '.pdf').replace(/\/(g[89]-s\d-short-test\d-set\d)\.html$/, '/pdf/$1.pdf');
const keyOf = (e: Exam) => e.group === 'p' ? e.href.replace('/interactive/', '/answer-keys/').replace('-interactive.html', '-answer-key.pdf') : pdfOf(e).replace('.pdf', '-answer-key.pdf');
const SKILLS: { id: string; en: string; ar: string; groups: string[] }[] = [
    { id: 'l', en: 'Listening', ar: 'الاستماع', groups: ['t1', 's2t1', 'g9s1t1', 'g9s2t1'] },
    { id: 'v', en: 'Vocabulary & Grammar', ar: 'المفردات والقواعد', groups: ['p', 's2t2', 'g9s1t2', 'g9s2t2'] },
    { id: 'r', en: 'Reading', ar: 'القراءة', groups: ['t1', 's2t1', 'g9s1t1', 'g9s2t1'] },
    { id: 'w', en: 'Writing', ar: 'الكتابة', groups: ['p', 's2t2', 'g9s1t2', 'g9s2t2'] },
];
const GRADES = [5, 6, 7, 8, 9, 10, 11, 12];
const SHELVES: { id: Exam['shelf']; en: string; ar: string; hint: string }[] = [
    { id: 'official', en: 'Official-shape exams', ar: 'بهيكل الامتحانات الرسمية', hint: 'Labelled with the exam year' },
    { id: 'practice', en: 'Our practice exams', ar: 'امتحاناتنا التدريبية', hint: 'All-new questions' },
    { id: 'short', en: 'Short tests', ar: 'اختبارات قصيرة', hint: 'Quick checks' },
];

type View = 'welcome' | 'home' | number;

export function App() {
    const [hist, setHist] = useState<View[]>(['welcome']);
    const [sem, setSem] = useState<number>(1);
    const [mode, setMode] = useState<'test' | 'skill'>('test');
    const view = hist[hist.length - 1];
    const go = (v: View) => setHist([...hist, v]);
    const back = () => setHist(hist.length > 1 ? hist.slice(0, -1) : hist);
    const next = () => {
        if (view === 'welcome') go('home');
        else if (view === 'home') go(GRADES[0]);
        else if (typeof view === 'number' && view < GRADES[GRADES.length - 1]) go(view + 1);
    };
    const canNext = view !== GRADES[GRADES.length - 1];
    const grade = typeof view === 'number' ? view : null;
    const list = EXAMS.filter((e) => e.grade === grade && e.sem === sem);
    const count = (g: number) => EXAMS.filter((e) => e.grade === g).length;
    return <div className="ex">
        <header className="exh">
            <h1>Easy English Exams</h1>
            <p lang="ar" dir="rtl">اختبارات تفاعلية · ملاحظات فورية · صوت طبيعي</p>
        </header>
        {view === 'welcome' ? <section className="welcome">
            <img className="hero" src={welcome} alt="A smiling student in an Omani kuma holds up an A+ exam paper in front of an Easy English banner" />
            <p className="goal">The more you practise, the more marks you get</p>
            <p className="goal-ar" lang="ar" dir="rtl">كلما تدرّبت أكثر، حصلت على درجات أعلى</p>
            <p className="sub">Interactive exams with instant feedback. Open an exam and answer on your phone.</p>
            <button className="cta" onClick={() => go('home')}>Let&apos;s practise</button>
            <p className="journey">Start your journey · <span lang="ar" dir="rtl">ابدأ رحلتك</span></p>
        </section> : view === 'home' ? <section>
            <h2>Choose your grade <span lang="ar" dir="rtl">اختر صفك</span></h2>
            <div className="pills">
                {GRADES.map((g) => <button key={g} className="pill" onClick={() => { setSem(1); go(g); }}>
                    <b>Grade {g}</b>
                    <small>{count(g) ? `${count(g)} exam${count(g) > 1 ? 's' : ''}` : 'soon'}</small>
                </button>)}
            </div>
        </section> : <section>
            <h2>Grade {grade} · <span lang="ar" dir="rtl">الصف {grade}</span></h2>
            <div className="tabs">
                {[1, 2].map((s) => <button key={s} className={sem === s ? 'on' : ''} onClick={() => setSem(s)}>Semester {s}</button>)}
            </div>
            {grade === 8 || grade === 9 ? <div className="tabs">
                <button className={mode === 'test' ? 'on' : ''} onClick={() => setMode('test')}>By test <span lang="ar" dir="rtl">حسب الاختبار</span></button>
                <button className={mode === 'skill' ? 'on' : ''} onClick={() => setMode('skill')}>By skill <span lang="ar" dir="rtl">حسب المهارة</span></button>
            </div> : null}
            {(grade === 8 || grade === 9) && mode === 'skill' ? SKILLS.map((k) => {
                const items = EXAMS.filter((e) => e.grade === grade && e.compact && k.groups.includes(e.group ?? ''));
                return <div key={k.id} className="shelf">
                    <h3>{k.en} · <span lang="ar" dir="rtl">{k.ar}</span></h3>
                    {[1, 2].map((sm) => <div key={sm}><p className="note">Semester {sm}</p><div className="pills">{items.filter((e) => e.sem === sm).map((e) => <a key={e.href} className="pill" href={e.href} target="_blank" rel="noopener noreferrer"><b>{e.group === 'p' ? 'Practice ' + e.title.replace('Test ', '') : e.title}</b></a>)}</div></div>)}
                </div>;
            }) : null}
            {(grade === 8 || grade === 9) && mode === 'skill' ? <p className="note">Each page holds two skills, so a Listening and a Reading link open the same test.</p> : null}
            {mode === 'skill' && (grade === 8 || grade === 9) ? null : SHELVES.map((sh) => {
                const items = list.filter((e) => e.shelf === sh.id);
                return <div key={sh.id} className="shelf">
                    <h3>{sh.en} · <span lang="ar" dir="rtl">{sh.ar}</span></h3>
                    {items.length === 0 ? <p className="empty">Coming soon</p> : <>
                        {items.filter((e) => !e.compact).map((e) => <a key={e.href} className="ecard" href={e.href} target="_blank" rel="noopener noreferrer">
                            {e.year ? <span className="yr">{e.year}</span> : null}
                            <b>{e.title}</b>
                            {e.ar ? <span lang="ar" dir="rtl" className="ar">{e.ar}</span> : null}
                            <span className="meta">{[e.marks ? `${e.marks} marks` : '', e.time ?? '', e.audio ? 'audio' : '', 'instant feedback'].filter(Boolean).join(' · ')}</span>
                            {e.note ? <span className="note">{e.note}</span> : null}
                            <span className="go">Open ↗</span>
                        </a>)}
                        {[['t1', 'Test 1 · Listening + Reading · 10 marks · one period · audio', 'اختبار ١ · استماع وقراءة'], ['p', 'Test 2 practice · Grammar, Vocabulary + Writing', 'اختبار ٢ تدريبي · قواعد ومفردات وكتابة'], ['s2t1', 'Test 1 · Listening + Reading · 10 marks · one period · audio', 'اختبار ١ · استماع وقراءة'], ['s2t2', 'Test 2 · Grammar, Vocabulary + Evaluative writing · 10 marks · one period', 'اختبار ٢ · قواعد ومفردات وكتابة'], ['g9s1t1', 'Test 1 · Listening + Reading · 10 marks · one period · audio', 'اختبار ١ · استماع وقراءة'], ['g9s1t2', 'Test 2 · Grammar, Vocabulary + Narrative writing · 10 marks · one period', 'اختبار ٢ · قواعد ومفردات وكتابة سردية'], ['g9s2t1', 'Test 1 · Listening (notes) + Reading · 10 marks · one period · audio', 'اختبار ١ · استماع وقراءة'], ['g9s2t2', 'Test 2 · Grammar, Vocabulary + Evaluative writing · 10 marks · one period', 'اختبار ٢ · قواعد ومفردات وكتابة تقويمية']].map(([g, en, ar]) => items.some((e) => e.compact && e.group === g) ? <div key={g}><p className="note">{en} · <span lang="ar" dir="rtl">{ar}</span></p><div className="pills">{items.filter((e) => e.compact && e.group === g).map((e) => <a key={e.href} className="pill" href={e.href} target="_blank" rel="noopener noreferrer"><b>{g === 'p' ? e.title.replace('Test ', '') : e.title}</b></a>)}</div><p className="pdfs"><b>PDF</b> {items.filter((e) => e.compact && e.group === g).map((e, i) => <a key={e.href} href={pdfOf(e)} target="_blank" rel="noopener noreferrer">{e.group === 'p' ? e.title.replace('Test ', '') : e.title.replace('Set ', '')}</a>)} <b>Key</b> {items.filter((e) => e.compact && e.group === g).map((e) => <a key={e.href + 'k'} href={keyOf(e)} target="_blank" rel="noopener noreferrer">{e.group === 'p' ? e.title.replace('Test ', '') : e.title.replace('Set ', '')}</a>)}</p></div> : null)}
                    </>}
                    </div>;
            })}
        </section>}
        <nav className="nav">
            <button onClick={back} disabled={hist.length < 2}>← Back <span lang="ar" dir="rtl">السابق</span></button>
            <button onClick={next} disabled={!canNext}>Next → <span lang="ar" dir="rtl">التالي</span></button>
        </nav>
        <footer>© 2026 Easy English with Yasser Hassan. All rights reserved.<br /><span lang="ar" dir="rtl">© 2026 Easy English with Yasser Hassan. جميع الحقوق محفوظة.</span><br /><small>Preview · v15</small></footer>
    </div>;
}
