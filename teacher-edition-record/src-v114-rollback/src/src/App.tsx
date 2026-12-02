import React, { useEffect } from 'react';
import appBody from './appBody';
import { start } from './appCode';
import './ehub.css';
import p51 from './pdf/Unit-Planner-Grade5-Semester1.pdf';
import p52 from './pdf/Unit-Planner-Grade5-Semester2.pdf';
import p61 from './pdf/Unit-Planner-Grade6-Semester1.pdf';
import p62 from './pdf/Unit-Planner-Grade6-Semester2.pdf';
import p71 from './pdf/Unit-Planner-Grade7-Semester1.pdf';
import p72 from './pdf/Unit-Planner-Grade7-Semester2.pdf';
import p81 from './pdf/Unit-Planner-Grade8-Semester1.pdf';
import p82 from './pdf/Unit-Planner-Grade8-Semester2.pdf';
import p91 from './pdf/Unit-Planner-Grade9-Semester1.pdf';
import p92 from './pdf/Unit-Planner-Grade9-Semester2.pdf';
import p101 from './pdf/Unit-Planner-Grade10-Semester1.pdf';
import p102 from './pdf/Unit-Planner-Grade10-Semester2.pdf';
import p111 from './pdf/Unit-Planner-Grade11-Semester1.pdf';
import p112 from './pdf/Unit-Planner-Grade11-Semester2.pdf';
import p121 from './pdf/Unit-Planner-Grade12-Semester1.pdf';
import p122 from './pdf/Unit-Planner-Grade12-Semester2.pdf';
(window as any).__PLN_PDF={g5s1:p51,g5s2:p52,g6s1:p61,g6s2:p62,g7s1:p71,g7s2:p72,g8s1:p81,g8s2:p82,g9s1:p91,g9s2:p92,g10s1:p101,g10s2:p102,g11s1:p111,g11s2:p112,g12s1:p121,g12s2:p122,};
(window as any).__AURL=function(u:string){if(!u||u.charAt(0)!=='.')return Promise.resolve(u);return new Promise(function(res){var d=document.createElement('div');d.style.display='none';d.innerHTML='<img src="'+u+'" alt="">';document.body.appendChild(d);var im=d.querySelector('img') as HTMLImageElement,n=0;var t=setInterval(function(){var v=im.currentSrc||im.src;if(v.indexOf('lease=')>0||++n>60){clearInterval(t);d.remove();res(v.indexOf('lease=')>0?v:u);}},50);});};
export function App() {
    useEffect(() => {
        try {
            const mem = new Map<string, string>();
            const shim = {
                getItem: (k: string) => (mem.has(k) ? (mem.get(k) as string) : null),
                setItem: (k: string, v: string) => { mem.set(k, String(v)); },
                removeItem: (k: string) => { mem.delete(k); },
                clear: () => { mem.clear(); },
                key: (i: number) => [...mem.keys()][i] ?? null,
                get length() { return mem.size; },
            };
            Object.defineProperty(window, 'localStorage', { configurable: true, value: shim });
        } catch (e) { }
        (window as any).__DIAG = 'https://yasserhassan-hup.github.io/easy-english-media/videos/diag.mp4';
        (window as any).__PLATFORM = 'teacher';
        (window as any).__IMGS = {}; (window as any).__PHOTO = ''; (window as any).__SUMS = {};
        (window as any).__VIDS = {}; (window as any).__DICT = {}; (window as any).__LIS = {}; (window as any).__EXPDF = {};
        start();
    }, []);
    return <div className="ehub" dangerouslySetInnerHTML={{ __html: appBody }} />;
}
