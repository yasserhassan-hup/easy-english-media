import React, { useEffect } from 'react';
import appBody0 from './appBody';
import schoolLogo from './school-logo.png';
import vision2040 from './vision2040.png';
import sultanImg from './sultan.jpg';
import ministryLogo from './ministry.png';
const appBody = appBody0.replace('</header>', '</header><div id="gradetop"></div>');
(window as any).__SULTAN = sultanImg; (window as any).__SCHLOGO = schoolLogo; (window as any).__MINLOGO = ministryLogo; (window as any).__VIS2040 = vision2040;
// Vision/mission toggle: delegated listener so it works for re-inserted headers and inside the hosted-file sandbox
document.addEventListener('click', (e) => {
  const t = e.target as HTMLElement | null;
  const b = t && t.closest ? t.closest('.sbvmb') : null;
  if (!b) return;
  const p = b.parentElement;
  if (!p) return;
  const open = p.classList.toggle('open');
  b.setAttribute('aria-expanded', open ? 'true' : 'false');
});
import { start } from './appCode';
import './ehub.css';
const g12u1lesson = 'https://raw.githubusercontent.com/yasserhassan-hup/easy-english-media/main/g12u1-lesson.mp4';
const g12u2lesson = 'https://raw.githubusercontent.com/yasserhassan-hup/easy-english-media/main/g12u2-lesson.mp4';
const g12u3lesson = 'https://raw.githubusercontent.com/yasserhassan-hup/easy-english-media/main/g12u3-lesson.mp4';
const g12u4lesson = 'https://raw.githubusercontent.com/yasserhassan-hup/easy-english-media/main/g12u4-lesson.mp4';
const g12u5lesson = 'https://raw.githubusercontent.com/yasserhassan-hup/easy-english-media/main/g12u5-lesson.mp4';
const g12u6lesson = 'https://raw.githubusercontent.com/yasserhassan-hup/easy-english-media/main/g12u6-lesson.mp4';
const g12u7lesson = 'https://raw.githubusercontent.com/yasserhassan-hup/easy-english-media/main/g12u7-lesson.mp4';
const g12u8lesson = 'https://raw.githubusercontent.com/yasserhassan-hup/easy-english-media/main/g12u8-lesson.mp4';
const g12u9lesson = 'https://raw.githubusercontent.com/yasserhassan-hup/easy-english-media/main/g12u9-lesson.mp4';
const g12u10lesson = 'https://raw.githubusercontent.com/yasserhassan-hup/easy-english-media/main/g12u10-lesson.mp4';
const g12u11lesson = 'https://raw.githubusercontent.com/yasserhassan-hup/easy-english-media/main/g12u11-lesson.mp4';
const g12u12lesson = 'https://raw.githubusercontent.com/yasserhassan-hup/easy-english-media/main/g12u12-lesson.mp4';
const g12u13lesson = 'https://raw.githubusercontent.com/yasserhassan-hup/easy-english-media/main/g12u13-lesson.mp4';
const g12u14lesson = 'https://raw.githubusercontent.com/yasserhassan-hup/easy-english-media/main/g12u14-lesson.mp4';
const g12u15lesson = 'https://raw.githubusercontent.com/yasserhassan-hup/easy-english-media/main/g12u15-lesson.mp4';
const g12u16lesson = 'https://raw.githubusercontent.com/yasserhassan-hup/easy-english-media/main/g12u16-lesson.mp4';
const g12u17lesson = 'https://raw.githubusercontent.com/yasserhassan-hup/easy-english-media/main/g12u17-lesson.mp4';
const g12u18lesson = 'https://raw.githubusercontent.com/yasserhassan-hup/easy-english-media/main/g12u18-lesson.mp4';
const g12u19lesson = 'https://raw.githubusercontent.com/yasserhassan-hup/easy-english-media/main/g12u19-lesson.mp4';
const g12u20lesson = 'https://raw.githubusercontent.com/yasserhassan-hup/easy-english-media/main/g12u20-lesson.mp4';
import lu5d1 from './audio/u5/d1.mp3'; import lu5d2 from './audio/u5/d2.mp3'; import lu5d3 from './audio/u5/d3.mp3'; import lu5d4 from './audio/u5/d4.mp3'; import lu5d5 from './audio/u5/d5.mp3';
import lu6d1 from './audio/u6/d1.mp3'; import lu6d2 from './audio/u6/d2.mp3'; import lu6d3 from './audio/u6/d3.mp3'; import lu6d4 from './audio/u6/d4.mp3'; import lu6d5 from './audio/u6/d5.mp3';
import lu7d1 from './audio/u7/d1.mp3'; import lu7d2 from './audio/u7/d2.mp3'; import lu7d3 from './audio/u7/d3.mp3'; import lu7d4 from './audio/u7/d4.mp3'; import lu7d5 from './audio/u7/d5.mp3';
import lu8d1 from './audio/u8/d1.mp3'; import lu8d2 from './audio/u8/d2.mp3'; import lu8d3 from './audio/u8/d3.mp3'; import lu8d4 from './audio/u8/d4.mp3'; import lu8d5 from './audio/u8/d5.mp3';
import lex1d1 from './audio/exam/l1d1.mp3'; import lex1d2 from './audio/exam/l1d2.mp3'; import lex1d3 from './audio/exam/l1d3.mp3'; import lex1d4 from './audio/exam/l1d4.mp3'; import lex1d5 from './audio/exam/l1d5.mp3';
import lex2 from './audio/exam/l2.mp3';
import lex9t1 from './audio/g9exam/l1t1.mp3'; import lex9t2 from './audio/g9exam/l1t2.mp3'; import lex9t3 from './audio/g9exam/l1t3.mp3'; import lex9t4 from './audio/g9exam/l1t4.mp3'; import lex9t5 from './audio/g9exam/l1t5.mp3'; import lex9l2 from './audio/g9exam/l2.mp3';

import imgDesert from './assets/geo-desert.jpg';
import imgJungle from './assets/geo-jungle.jpg';
import imgOcean from './assets/geo-ocean.jpg';
import imgCave from './assets/geo-cave.jpg';
import imgCliff from './assets/geo-cliff.jpg';
import imgCoast from './assets/geo-coast.jpg';
import imgWhale from './assets/animal-whale.jpg';
import imgKettle from './assets/machine-kettle.jpg';
import imgOven from './assets/machine-oven.jpg';
import imgSewing from './assets/machine-sewing.jpg';
import imgHeadache from './assets/health-headache.jpg';
const laG12exa = 'https://raw.githubusercontent.com/yasserhassan-hup/easy-english-media/main/g12exa.mp3';
const laG12exb = 'https://raw.githubusercontent.com/yasserhassan-hup/easy-english-media/main/g12exb.mp3';
const laG12exc = 'https://raw.githubusercontent.com/yasserhassan-hup/easy-english-media/main/g12exc.mp3';
const laG12exd = 'https://raw.githubusercontent.com/yasserhassan-hup/easy-english-media/main/g12exd.mp3';
const vG9SGram = 'https://raw.githubusercontent.com/yasserhassan-hup/easy-english-media/main/g9s-gram.mp4';
const vG9SDia = 'https://raw.githubusercontent.com/yasserhassan-hup/easy-english-media/main/g9s-dia.mp4';
const vG9U1Gram = 'https://raw.githubusercontent.com/yasserhassan-hup/easy-english-media/main/g9u1-gram.mp4';
const vG9U1Dia = 'https://raw.githubusercontent.com/yasserhassan-hup/easy-english-media/main/g9u1-dia.mp4';
const vG9U2Gram = 'https://raw.githubusercontent.com/yasserhassan-hup/easy-english-media/main/g9u2-gram.mp4';
const vG9U2Dia = 'https://raw.githubusercontent.com/yasserhassan-hup/easy-english-media/main/g9u2-dia.mp4';
const vG9U3Gram = 'https://raw.githubusercontent.com/yasserhassan-hup/easy-english-media/main/g9u3-gram.mp4';
const vG9U3Dia = 'https://raw.githubusercontent.com/yasserhassan-hup/easy-english-media/main/g9u3-dia.mp4';
const laG9Slis = 'https://raw.githubusercontent.com/yasserhassan-hup/easy-english-media/main/g9s-lis.mp3';
const laG9U1lis = 'https://raw.githubusercontent.com/yasserhassan-hup/easy-english-media/main/g9u1-lis.mp3';
const laG9U2lis = 'https://raw.githubusercontent.com/yasserhassan-hup/easy-english-media/main/g9u2-lis.mp3';
const laG9U3lis = 'https://raw.githubusercontent.com/yasserhassan-hup/easy-english-media/main/g9u3-lis.mp3';
import laGxg10a from './audio/gx/g10a.mp3'; import laGxg10b from './audio/gx/g10b.mp3'; import laGxg11a from './audio/gx/g11a.mp3'; import laGxg11b from './audio/gx/g11b.mp3'; 
const laG9exlis = 'https://raw.githubusercontent.com/yasserhassan-hup/easy-english-media/main/g9ex-lis.mp3';
import dctWhale from './audio/dict/whale.mp3';
import dctDolphin from './audio/dict/dolphin.mp3';
import dctShark from './audio/dict/shark.mp3';
import dctSeal from './audio/dict/seal.mp3';
import dctJellyfish from './audio/dict/jellyfish.mp3';
import dctOctopus from './audio/dict/octopus.mp3';
import dctSquid from './audio/dict/squid.mp3';
import dctLobster from './audio/dict/lobster.mp3';
import dctOyster from './audio/dict/oyster.mp3';
import dctSeahorse from './audio/dict/seahorse.mp3';
import dctTurtle from './audio/dict/turtle.mp3';
import dctRay from './audio/dict/ray.mp3';
import laG6st1 from './audio/g6st1.mp3';
import laG7st1 from './audio/g7st1.mp3';
import laG8st1 from './audio/g8st1.mp3';
import laG8u4D1 from './audio/g8/g8u4-d1.mp3';
import laG8exbL1d1 from './audio/g8/g8exb-l1d1.mp3';
import laG8exbL1d2 from './audio/g8/g8exb-l1d2.mp3';
import laG8exbL1d3 from './audio/g8/g8exb-l1d3.mp3';
import laG8exbL1d4 from './audio/g8/g8exb-l1d4.mp3';
import laG8exbL1d5 from './audio/g8/g8exb-l1d5.mp3';
import laG8exbL2 from './audio/g8/g8exb-l2.mp3';
import laG8excL1d1 from './audio/g8/g8exc-l1d1.mp3';
import laG8excL1d2 from './audio/g8/g8exc-l1d2.mp3';
import laG8excL1d3 from './audio/g8/g8exc-l1d3.mp3';
import laG8excL1d4 from './audio/g8/g8exc-l1d4.mp3';
import laG8excL1d5 from './audio/g8/g8exc-l1d5.mp3';
import laG8excL2 from './audio/g8/g8exc-l2.mp3';
import laG8u4D2 from './audio/g8/g8u4-d2.mp3';
import laG8u4D3 from './audio/g8/g8u4-d3.mp3';
import laG8u4D4 from './audio/g8/g8u4-d4.mp3';
import laG8u4D5 from './audio/g8/g8u4-d5.mp3';
import laG8u5D1 from './audio/g8/g8u5-d1.mp3';
import laG8u5D2 from './audio/g8/g8u5-d2.mp3';
import laG8u5D3 from './audio/g8/g8u5-d3.mp3';
import laG8u5D4 from './audio/g8/g8u5-d4.mp3';
import laG8u5D5 from './audio/g8/g8u5-d5.mp3';
import laG8u6D1 from './audio/g8/g8u6-d1.mp3';
import laG8u6D2 from './audio/g8/g8u6-d2.mp3';
import laG8u6D3 from './audio/g8/g8u6-d3.mp3';
import laG8u6D4 from './audio/g8/g8u6-d4.mp3';
import laG8u6D5 from './audio/g8/g8u6-d5.mp3';
import laG8exL1d1 from './audio/g8/g8ex-l1d1.mp3';
import laG8exL1d2 from './audio/g8/g8ex-l1d2.mp3';
import laG8exL1d3 from './audio/g8/g8ex-l1d3.mp3';
import laG8exL1d4 from './audio/g8/g8ex-l1d4.mp3';
import laG8exL1d5 from './audio/g8/g8ex-l1d5.mp3';
import laG8exL2 from './audio/g8/g8ex-l2.mp3';
import laG7u4D1 from './audio/g7/g7u4-d1.mp3';
import laG7u4D2 from './audio/g7/g7u4-d2.mp3';
import laG7u4D3 from './audio/g7/g7u4-d3.mp3';
import laG7u4D4 from './audio/g7/g7u4-d4.mp3';
import laG7u4D5 from './audio/g7/g7u4-d5.mp3';
import laG7u5D1 from './audio/g7/g7u5-d1.mp3';
import laG7u5D2 from './audio/g7/g7u5-d2.mp3';
import laG7u5D3 from './audio/g7/g7u5-d3.mp3';
import laG7u5D4 from './audio/g7/g7u5-d4.mp3';
import laG7u5D5 from './audio/g7/g7u5-d5.mp3';
import laG7u6D1 from './audio/g7/g7u6-d1.mp3';
import laG7u6D2 from './audio/g7/g7u6-d2.mp3';
import laG7u6D3 from './audio/g7/g7u6-d3.mp3';
import laG7u6D4 from './audio/g7/g7u6-d4.mp3';
import laG7u6D5 from './audio/g7/g7u6-d5.mp3';
import laG7exL1d1 from './audio/g7/g7ex-l1d1.mp3';
import laG7exL1d2 from './audio/g7/g7ex-l1d2.mp3';
import laG7exL1d3 from './audio/g7/g7ex-l1d3.mp3';
import laG7exL1d4 from './audio/g7/g7ex-l1d4.mp3';
import laG7exL1d5 from './audio/g7/g7ex-l1d5.mp3';
import laG7exL2 from './audio/g7/g7ex-l2.mp3';
import imgG6st1A from './assets/g6st1-a.jpg';
import imgG6st1B from './assets/g6st1-b.jpg';
import imgG6st1C from './assets/g6st1-c.jpg';
import imgG6st1D from './assets/g6st1-d.jpg';
import imgG6st1E from './assets/g6st1-e.jpg';
import imgG6st1F from './assets/g6st1-f.jpg';
import imgSFs1l1a from './assets/fs1-l1a.jpg';
import imgSFs1l1b from './assets/fs1-l1b.jpg';
import imgSFs1l1c from './assets/fs1-l1c.jpg';
import imgSFs1l1d from './assets/fs1-l1d.jpg';
import imgSFs1l1e from './assets/fs1-l1e.jpg';
import imgSFs1l1f from './assets/fs1-l1f.jpg';
import imgSFs1v1 from './assets/fs1-v1.jpg';
import imgSFs1v2 from './assets/fs1-v2.jpg';
import imgSFs1v3 from './assets/fs1-v3.jpg';
import imgSFs1v4 from './assets/fs1-v4.jpg';
import imgSFs1v5 from './assets/fs1-v5.jpg';
import imgSFs1r1a from './assets/fs1-r1a.jpg';
import imgSFs1r1b from './assets/fs1-r1b.jpg';
import imgSFs1r1c from './assets/fs1-r1c.jpg';
import imgSFs1r1d from './assets/fs1-r1d.jpg';
import imgSFs1r1e from './assets/fs1-r1e.jpg';
import imgSFs2l1a from './assets/fs2-l1a.jpg';
import imgSFs2l1b from './assets/fs2-l1b.jpg';
import imgSFs2l1c from './assets/fs2-l1c.jpg';
import imgSFs2l1d from './assets/fs2-l1d.jpg';
import imgSFs2l1e from './assets/fs2-l1e.jpg';
import imgSFs2l1f from './assets/fs2-l1f.jpg';
import imgSFs2v1 from './assets/fs2-v1.jpg';
import imgSFs2v2 from './assets/fs2-v2.jpg';
import imgSFs2v3 from './assets/fs2-v3.jpg';
import imgSFs2v4 from './assets/fs2-v4.jpg';
import imgSFs2v5 from './assets/fs2-v5.jpg';
import imgSFs2r1a from './assets/fs2-r1a.jpg';
import imgSFs2r1b from './assets/fs2-r1b.jpg';
import imgSFs2r1c from './assets/fs2-r1c.jpg';
import imgSFs2r1d from './assets/fs2-r1d.jpg';
import imgSFs2r1e from './assets/fs2-r1e.jpg';
import imgG7st1A from './assets/g7st1-a.jpg';
import imgG7st1B from './assets/g7st1-b.jpg';
import imgG7st1C from './assets/g7st1-c.jpg';
import imgG7st1D from './assets/g7st1-d.jpg';
import imgG7st1E from './assets/g7st1-e.jpg';
import imgG7st1F from './assets/g7st1-f.jpg';
import imgG8st1A from './assets/g8st1-a.jpg';
import imgG8st1B from './assets/g8st1-b.jpg';
import imgG8st1C from './assets/g8st1-c.jpg';
import imgG8st1D from './assets/g8st1-d.jpg';
import imgG8st1E from './assets/g8st1-e.jpg';
import imgG8st1F from './assets/g8st1-f.jpg';
import imgG8exBattery from './assets/g8ex-battery.jpg';
import imgG8exCertificate from './assets/g8ex-certificate.jpg';
import imgG8exCertificate2 from './assets/g8ex-certificate2.jpg';
import imgG8exElectricity from './assets/g8ex-electricity.jpg';
import imgG8exEmoji from './assets/g8ex-emoji.jpg';
import imgG8exMicroscope from './assets/g8ex-microscope.jpg';
import imgG8exNervous from './assets/g8ex-nervous.jpg';
import imgG8exPodcast from './assets/g8ex-podcast.jpg';
import imgG8exPrescription from './assets/g8ex-prescription.jpg';
import imgG8exReport from './assets/g8ex-report.jpg';
import imgG8exSign from './assets/g8ex-sign.jpg';
import imgG8exTrophy from './assets/g8ex-trophy.jpg';
import imgG8exWheel from './assets/g8ex-wheel.jpg';
import imgG8exXray from './assets/g8ex-xray.jpg';
import imgG8exXray2 from './assets/g8ex-xray2.jpg';
import imgG7exStation from './assets/g7ex-station.jpg';
import imgG7exTraffic from './assets/g7ex-traffic.jpg';
import imgG7exFountain from './assets/g7ex-fountain.jpg';
import imgG7exPolice from './assets/g7ex-police.jpg';
import imgG7exLibrary from './assets/g7ex-library.jpg';
import imgG7exTower from './assets/g7ex-tower.jpg';
import imgG7exBackpacker from './assets/g7ex-backpacker.jpg';
import imgG7exCoach from './assets/g7ex-coach.jpg';
import imgG7exInventor from './assets/g7ex-inventor.jpg';
import imgG7exBiography from './assets/g7ex-biography.jpg';
import imgG7exPavement from './assets/g7ex-pavement.jpg';
import imgG7exStatue from './assets/g7ex-statue.jpg';
import imgG7exDiver from './assets/g7ex-diver.jpg';
import imgG7exRecipe from './assets/g7ex-recipe.jpg';
import imgG7exLorry from './assets/g7ex-lorry.jpg';
import imgG7exNovel from './assets/g7ex-novel.jpg';
import imgSumG6u4_1 from './assets/sum-g6u4-1.jpg';
import imgSumG6u4_2 from './assets/sum-g6u4-2.jpg';
import imgSumG6u4_3 from './assets/sum-g6u4-3.jpg';
import imgSumG6u4_4 from './assets/sum-g6u4-4.jpg';
import imgSumG6u4_5 from './assets/sum-g6u4-5.jpg';
import imgSumG6u5_1 from './assets/sum-g6u5-1.jpg';
import imgSumG6u5_2 from './assets/sum-g6u5-2.jpg';
import imgSumG6u5_3 from './assets/sum-g6u5-3.jpg';
import imgSumG6u5_4 from './assets/sum-g6u5-4.jpg';
import imgSumG6u5_5 from './assets/sum-g6u5-5.jpg';
import imgSumG6u6_1 from './assets/sum-g6u6-1.jpg';
import imgSumG6u6_2 from './assets/sum-g6u6-2.jpg';
import imgSumG6u6_3 from './assets/sum-g6u6-3.jpg';
import imgSumG6u6_4 from './assets/sum-g6u6-4.jpg';
import imgSumG6u6_5 from './assets/sum-g6u6-5.jpg';
import imgSumG8u4_1 from './assets/sum-g8u4-1.jpg';
import imgSumG8u4_2 from './assets/sum-g8u4-2.jpg';
import imgSumG8u4_3 from './assets/sum-g8u4-3.jpg';
import imgSumG8u4_4 from './assets/sum-g8u4-4.jpg';
import imgSumG8u4_5 from './assets/sum-g8u4-5.jpg';
import imgSumG8u5_1 from './assets/sum-g8u5-1.jpg';
import imgSumG8u5_2 from './assets/sum-g8u5-2.jpg';
import imgSumG8u5_3 from './assets/sum-g8u5-3.jpg';
import imgSumG8u5_4 from './assets/sum-g8u5-4.jpg';
import imgSumG8u6_1 from './assets/sum-g8u6-1.jpg';
import imgSumG8u6_2 from './assets/sum-g8u6-2.jpg';
import imgSumG8u6_3 from './assets/sum-g8u6-3.jpg';
import imgSumG8u6_4 from './assets/sum-g8u6-4.jpg';
import imgSumG7u4_1 from './assets/sum-g7u4-1.jpg';
import imgSumG7u4_2 from './assets/sum-g7u4-2.jpg';
import imgSumG7u4_3 from './assets/sum-g7u4-3.jpg';
import imgSumG7u4_4 from './assets/sum-g7u4-4.jpg';
import imgSumG7u4_5 from './assets/sum-g7u4-5.jpg';
import imgSumG7u5_1 from './assets/sum-g7u5-1.jpg';
import imgSumG7u5_2 from './assets/sum-g7u5-2.jpg';
import imgSumG7u5_3 from './assets/sum-g7u5-3.jpg';
import imgSumG7u5_4 from './assets/sum-g7u5-4.jpg';
import imgSumG7u5_5 from './assets/sum-g7u5-5.jpg';
import imgSumG7u6_1 from './assets/sum-g7u6-1.jpg';
import imgSumG7u6_2 from './assets/sum-g7u6-2.jpg';
import imgSumG7u6_3 from './assets/sum-g7u6-3.jpg';
import imgSumG7u6_4 from './assets/sum-g7u6-4.jpg';
import imgSumG7u6_5 from './assets/sum-g7u6-5.jpg';
import imgSumU5_1 from './assets/sum-u5-1.jpg';
import imgSumU5_2 from './assets/sum-u5-2.jpg';
import imgSumU5_3 from './assets/sum-u5-3.jpg';
import imgSumU5_4 from './assets/sum-u5-4.jpg';
import imgSumU6_1 from './assets/sum-u6-1.jpg';
import imgSumU6_2 from './assets/sum-u6-2.jpg';
import imgSumU6_3 from './assets/sum-u6-3.jpg';
import imgSumU6_4 from './assets/sum-u6-4.jpg';
import imgSumU7_1 from './assets/sum-u7-1.jpg';
import imgSumU7_2 from './assets/sum-u7-2.jpg';
import imgSumU7_3 from './assets/sum-u7-3.jpg';
import imgSumU7_4 from './assets/sum-u7-4.jpg';
import imgSumU8_1 from './assets/sum-u8-1.jpg';
import imgSumU8_2 from './assets/sum-u8-2.jpg';
import imgSumU8_3 from './assets/sum-u8-3.jpg';
import imgSumU8_4 from './assets/sum-u8-4.jpg';

// __SUMS-ENTRY
import { g5aExamPdf, g5bExamPdf, g5cExamPdf, g6aExamPdf, g6bExamPdf, g6cExamPdf, g7aExamPdf, g7HandbookPdf, g8aExamPdf, g8bExamPdf, g8cExamPdf , g7st1ExamPdf, g7st2ExamPdf, g7st3ExamPdf, g7st4ExamPdf, g7st5ExamPdf } from './examPdfs';
import laG6u4D1 from './audio/g6/g6u4-d1.mp3';
import laG6u4D2 from './audio/g6/g6u4-d2.mp3';
import laG6u4D3 from './audio/g6/g6u4-d3.mp3';
import laG6u4D4 from './audio/g6/g6u4-d4.mp3';
import laG6u4D5 from './audio/g6/g6u4-d5.mp3';
import laG6u5D1 from './audio/g6/g6u5-d1.mp3';
import laG6u5D2 from './audio/g6/g6u5-d2.mp3';
import laG6u5D3 from './audio/g6/g6u5-d3.mp3';
import laG6u5D4 from './audio/g6/g6u5-d4.mp3';
import laG6u5D5 from './audio/g6/g6u5-d5.mp3';
import laG6u6D1 from './audio/g6/g6u6-d1.mp3';
import laG6u6D2 from './audio/g6/g6u6-d2.mp3';
import laG6u6D3 from './audio/g6/g6u6-d3.mp3';
import laG6u6D4 from './audio/g6/g6u6-d4.mp3';
import laG6u6D5 from './audio/g6/g6u6-d5.mp3';
import laG6exL1d1 from './audio/g6/g6ex-l1d1.mp3';
import laG6exL1d2 from './audio/g6/g6ex-l1d2.mp3';
import laG6exL1d3 from './audio/g6/g6ex-l1d3.mp3';
import laG6exL1d4 from './audio/g6/g6ex-l1d4.mp3';
import laG6exL1d5 from './audio/g6/g6ex-l1d5.mp3';
import laG6exL2 from './audio/g6/g6ex-l2.mp3';
import la_exb_l1d1 from './audio/exam/exb-l1d1.mp3';
import la_exb_l1d2 from './audio/exam/exb-l1d2.mp3';
import la_exb_l1d3 from './audio/exam/exb-l1d3.mp3';
import la_exb_l1d4 from './audio/exam/exb-l1d4.mp3';
import la_exb_l1d5 from './audio/exam/exb-l1d5.mp3';
import la_exb_l2 from './audio/exam/exb-l2.mp3';
import la_exc_l1d1 from './audio/exam/exc-l1d1.mp3';
import la_exc_l1d2 from './audio/exam/exc-l1d2.mp3';
import la_exc_l1d3 from './audio/exam/exc-l1d3.mp3';
import la_exc_l1d4 from './audio/exam/exc-l1d4.mp3';
import la_exc_l1d5 from './audio/exam/exc-l1d5.mp3';
import la_exc_l2 from './audio/exam/exc-l2.mp3';
import la_g6exb_l1d1 from './audio/g6/g6exb-l1d1.mp3';
import la_g6exb_l1d2 from './audio/g6/g6exb-l1d2.mp3';
import la_g6exb_l1d3 from './audio/g6/g6exb-l1d3.mp3';
import la_g6exb_l1d4 from './audio/g6/g6exb-l1d4.mp3';
import la_g6exb_l1d5 from './audio/g6/g6exb-l1d5.mp3';
import la_g6exb_l2 from './audio/g6/g6exb-l2.mp3';
import laG6sem1l1d1 from './audio/g6/g6sem1l1d1.mp3';
import laG6sem1l1d2 from './audio/g6/g6sem1l1d2.mp3';
import laG6sem1l1d3 from './audio/g6/g6sem1l1d3.mp3';
import laG6sem1l1d4 from './audio/g6/g6sem1l1d4.mp3';
import laG6sem1l1d5 from './audio/g6/g6sem1l1d5.mp3';
import laG6sem1l2 from './audio/g6/g6sem1l2.mp3';
import la_g6exc_l1d1 from './audio/g6/g6exc-l1d1.mp3';
import la_g6exc_l1d2 from './audio/g6/g6exc-l1d2.mp3';
import la_g6exc_l1d3 from './audio/g6/g6exc-l1d3.mp3';
import la_g6exc_l1d4 from './audio/g6/g6exc-l1d4.mp3';
import la_g6exc_l1d5 from './audio/g6/g6exc-l1d5.mp3';
import la_g6exc_l2 from './audio/g6/g6exc-l2.mp3';
import imgYasser from './assets/yasser.jpg';
import imgEx6Ambulance from './assets/ex6-ambulance.jpg';
import imgEx6Bandage from './assets/ex6-bandage.jpg';
import imgEx6Bracelet from './assets/ex6-bracelet.jpg';
import imgEx6Campsite from './assets/ex6-campsite.jpg';
import imgEx6Clothesshop from './assets/ex6-clothesshop.jpg';
import imgEx6Compass from './assets/ex6-compass.jpg';
import imgEx6Firstaid from './assets/ex6-firstaid.jpg';
import imgEx6Kitchen from './assets/ex6-kitchen.jpg';
import imgEx6Livingroom from './assets/ex6-livingroom.jpg';
import imgEx6Pan from './assets/ex6-pan.jpg';
import imgEx6Scarf from './assets/ex6-scarf.jpg';
import imgEx6Spoon from './assets/ex6-spoon.jpg';
import imgEx6Stove from './assets/ex6-stove.jpg';
import imgEx6Tidyroom from './assets/ex6-tidyroom.jpg';
import imgEx6Tie from './assets/ex6-tie.jpg';
import imgG6s1L1a from './assets/g6s1-l1a.png';
import imgG6s1L1b from './assets/g6s1-l1b.png';
import imgG6s1L1c from './assets/g6s1-l1c.png';
import imgG6s1L1d from './assets/g6s1-l1d.png';
import imgG6s1L1e from './assets/g6s1-l1e.png';
import imgG6s1L1f from './assets/g6s1-l1f.png';
import imgG6s1V1 from './assets/g6s1-v1.png';
import imgG6s1V2 from './assets/g6s1-v2.png';
import imgG6s1V3 from './assets/g6s1-v3.png';
import imgG6s1V4 from './assets/g6s1-v4.png';
import imgG6s1V5 from './assets/g6s1-v5.png';
import imgG6s1W1 from './assets/g6s1-w1.png';
import imgG6s1W2 from './assets/g6s1-w2.png';
import imgG6s1W3 from './assets/g6s1-w3.png';
import imgG9s1_1a from './assets/g9s1-1a.png';
import imgG9s1_1b from './assets/g9s1-1b.png';
import imgG9s1_1c from './assets/g9s1-1c.png';
import imgG9s1_2a from './assets/g9s1-2a.png';
import imgG9s1_2b from './assets/g9s1-2b.png';
import imgG9s1_2c from './assets/g9s1-2c.png';
import imgG9s1_3a from './assets/g9s1-3a.png';
import imgG9s1_3b from './assets/g9s1-3b.png';
import imgG9s1_3c from './assets/g9s1-3c.png';
import imgG9s1_4a from './assets/g9s1-4a.png';
import imgG9s1_4b from './assets/g9s1-4b.png';
import imgG9s1_4c from './assets/g9s1-4c.png';
import imgG9s1_5a from './assets/g9s1-5a.png';
import imgG9s1_5b from './assets/g9s1-5b.png';
import imgG9s1_5c from './assets/g9s1-5c.png';
export function App() {
    useEffect(() => {
        // The viewer sandbox blocks real browser storage; give the app an
        // in-memory store so scores and progress persist for the session.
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
        } catch (e) { /* keep the sandbox default; the app already handles storage failures */ }

        // Recorded lesson videos (mp4), keyed by unit + lesson kind.
        (window as any).__DIAG = 'https://yasserhassan-hup.github.io/easy-english-media/videos/diag.mp4';
        (window as any).__PLATFORM='student';
        (window as any).__IMGS = {desert: imgDesert, jungle: imgJungle, ocean: imgOcean, cave: imgCave, cliff: imgCliff, coast: imgCoast, whale: imgWhale, kettle: imgKettle, oven: imgOven, sewing: imgSewing, headache: imgHeadache, 'ex6-ambulance': imgEx6Ambulance, 'ex6-bandage': imgEx6Bandage, 'ex6-bracelet': imgEx6Bracelet, 'ex6-campsite': imgEx6Campsite, 'ex6-clothesshop': imgEx6Clothesshop, 'ex6-compass': imgEx6Compass, 'ex6-firstaid': imgEx6Firstaid, 'ex6-kitchen': imgEx6Kitchen, 'ex6-livingroom': imgEx6Livingroom, 'ex6-pan': imgEx6Pan, 'ex6-scarf': imgEx6Scarf, 'ex6-spoon': imgEx6Spoon, 'ex6-stove': imgEx6Stove, 'ex6-tidyroom': imgEx6Tidyroom, 'ex6-tie': imgEx6Tie, 'g7ex-station': imgG7exStation, 'g7ex-traffic': imgG7exTraffic, 'g7ex-fountain': imgG7exFountain, 'g7ex-police': imgG7exPolice, 'g7ex-library': imgG7exLibrary, 'g7ex-tower': imgG7exTower, 'g7ex-backpacker': imgG7exBackpacker, 'g7ex-coach': imgG7exCoach, 'g7ex-inventor': imgG7exInventor, 'g7ex-biography': imgG7exBiography, 'g7ex-pavement': imgG7exPavement, 'g7ex-statue': imgG7exStatue, 'g7ex-diver': imgG7exDiver, 'g7ex-recipe': imgG7exRecipe, 'g7ex-lorry': imgG7exLorry, 'g7ex-novel': imgG7exNovel, 'g6st1-a': imgG6st1A, 'g6st1-b': imgG6st1B, 'g6st1-c': imgG6st1C, 'g6st1-d': imgG6st1D, 'g6st1-e': imgG6st1E, 'g6st1-f': imgG6st1F, 'g7st1-a': imgG7st1A, 'g7st1-b': imgG7st1B, 'g7st1-c': imgG7st1C, 'g7st1-d': imgG7st1D, 'g7st1-e': imgG7st1E, 'g7st1-f': imgG7st1F, 'g8st1-a': imgG8st1A, 'g8st1-b': imgG8st1B, 'g8st1-c': imgG8st1C, 'g8st1-d': imgG8st1D, 'g8st1-e': imgG8st1E, 'g8st1-f': imgG8st1F, 'g8ex-battery': imgG8exBattery, 'g8ex-certificate': imgG8exCertificate, 'g8ex-certificate2': imgG8exCertificate2, 'g8ex-electricity': imgG8exElectricity, 'g8ex-emoji': imgG8exEmoji, 'g8ex-microscope': imgG8exMicroscope, 'g8ex-nervous': imgG8exNervous, 'g8ex-podcast': imgG8exPodcast, 'g8ex-prescription': imgG8exPrescription, 'g8ex-report': imgG8exReport, 'g8ex-sign': imgG8exSign, 'g8ex-trophy': imgG8exTrophy, 'g8ex-wheel': imgG8exWheel, 'g8ex-xray': imgG8exXray, 'g8ex-xray2': imgG8exXray2, 'fs1-l1a': imgSFs1l1a, 'fs1-l1b': imgSFs1l1b, 'fs1-l1c': imgSFs1l1c, 'fs1-l1d': imgSFs1l1d, 'fs1-l1e': imgSFs1l1e, 'fs1-l1f': imgSFs1l1f, 'fs1-v1': imgSFs1v1, 'fs1-v2': imgSFs1v2, 'fs1-v3': imgSFs1v3, 'fs1-v4': imgSFs1v4, 'fs1-v5': imgSFs1v5, 'fs1-r1a': imgSFs1r1a, 'fs1-r1b': imgSFs1r1b, 'fs1-r1c': imgSFs1r1c, 'fs1-r1d': imgSFs1r1d, 'fs1-r1e': imgSFs1r1e, 'fs2-l1a': imgSFs2l1a, 'fs2-l1b': imgSFs2l1b, 'fs2-l1c': imgSFs2l1c, 'fs2-l1d': imgSFs2l1d, 'fs2-l1e': imgSFs2l1e, 'fs2-l1f': imgSFs2l1f, 'fs2-v1': imgSFs2v1, 'fs2-v2': imgSFs2v2, 'fs2-v3': imgSFs2v3, 'fs2-v4': imgSFs2v4, 'fs2-v5': imgSFs2v5, 'fs2-r1a': imgSFs2r1a, 'fs2-r1b': imgSFs2r1b, 'fs2-r1c': imgSFs2r1c, 'fs2-r1d': imgSFs2r1d, 'fs2-r1e': imgSFs2r1e, 'g6s1-l1a': imgG6s1L1a, 'g6s1-l1b': imgG6s1L1b, 'g6s1-l1c': imgG6s1L1c, 'g6s1-l1d': imgG6s1L1d, 'g6s1-l1e': imgG6s1L1e, 'g6s1-l1f': imgG6s1L1f, 'g6s1-v1': imgG6s1V1, 'g6s1-v2': imgG6s1V2, 'g6s1-v3': imgG6s1V3, 'g6s1-v4': imgG6s1V4, 'g6s1-v5': imgG6s1V5, 'g6s1-w1': imgG6s1W1, 'g6s1-w2': imgG6s1W2, 'g6s1-w3': imgG6s1W3, 'g9s1-1a': imgG9s1_1a, 'g9s1-1b': imgG9s1_1b, 'g9s1-1c': imgG9s1_1c, 'g9s1-2a': imgG9s1_2a, 'g9s1-2b': imgG9s1_2b, 'g9s1-2c': imgG9s1_2c, 'g9s1-3a': imgG9s1_3a, 'g9s1-3b': imgG9s1_3b, 'g9s1-3c': imgG9s1_3c, 'g9s1-4a': imgG9s1_4a, 'g9s1-4b': imgG9s1_4b, 'g9s1-4c': imgG9s1_4c, 'g9s1-5a': imgG9s1_5a, 'g9s1-5b': imgG9s1_5b, 'g9s1-5c': imgG9s1_5c};
        (window as any).__PHOTO = imgYasser;
        (window as any).__SUMS = {'g6u4': [imgSumG6u4_1, imgSumG6u4_2, imgSumG6u4_3, imgSumG6u4_4, imgSumG6u4_5], 'g6u5': [imgSumG6u5_1, imgSumG6u5_2, imgSumG6u5_3, imgSumG6u5_4, imgSumG6u5_5], 'g6u6': [imgSumG6u6_1, imgSumG6u6_2, imgSumG6u6_3, imgSumG6u6_4, imgSumG6u6_5], 'g7u4': [imgSumG7u4_1, imgSumG7u4_2, imgSumG7u4_3, imgSumG7u4_4, imgSumG7u4_5], 'g7u5': [imgSumG7u5_1, imgSumG7u5_2, imgSumG7u5_3, imgSumG7u5_4, imgSumG7u5_5], 'g7u6': [imgSumG7u6_1, imgSumG7u6_2, imgSumG7u6_3, imgSumG7u6_4, imgSumG7u6_5], 'u5': [imgSumU5_1, imgSumU5_2, imgSumU5_3, imgSumU5_4], 'u6': [imgSumU6_1, imgSumU6_2, imgSumU6_3, imgSumU6_4], 'u7': [imgSumU7_1, imgSumU7_2, imgSumU7_3, imgSumU7_4], 'u8': [imgSumU8_1, imgSumU8_2, imgSumU8_3, imgSumU8_4], 'g8u4': [imgSumG8u4_1, imgSumG8u4_2, imgSumG8u4_3, imgSumG8u4_4, imgSumG8u4_5], 'g8u5': [imgSumG8u5_1, imgSumG8u5_2, imgSumG8u5_3, imgSumG8u5_4], 'g8u6': [imgSumG8u6_1, imgSumG8u6_2, imgSumG8u6_3, imgSumG8u6_4]};

        (window as any).__VIDS = {
            'u5vocab': 'https://yasserhassan-hup.github.io/easy-english-media/videos/u5-vocab.mp4', 'u5g1': 'https://yasserhassan-hup.github.io/easy-english-media/videos/u5-g1.mp4', 'u5g2': 'https://yasserhassan-hup.github.io/easy-english-media/videos/u5-g2.mp4', 'u5r1': 'https://yasserhassan-hup.github.io/easy-english-media/videos/u5-r1.mp4', 'u5r2': 'https://yasserhassan-hup.github.io/easy-english-media/videos/u5-r2.mp4',
            'u6vocab': 'https://yasserhassan-hup.github.io/easy-english-media/videos/u6-vocab.mp4', 'u6g1': 'https://yasserhassan-hup.github.io/easy-english-media/videos/u6-g1.mp4', 'u6g2': 'https://yasserhassan-hup.github.io/easy-english-media/videos/u6-g2.mp4', 'u6r1': 'https://yasserhassan-hup.github.io/easy-english-media/videos/u6-r1.mp4', 'u6r2': 'https://yasserhassan-hup.github.io/easy-english-media/videos/u6-r2.mp4',
            'u7vocab': 'https://yasserhassan-hup.github.io/easy-english-media/videos/u7-vocab.mp4', 'u7g1': 'https://yasserhassan-hup.github.io/easy-english-media/videos/u7-g1.mp4', 'u7g2': 'https://yasserhassan-hup.github.io/easy-english-media/videos/u7-g2.mp4', 'u7r1': 'https://yasserhassan-hup.github.io/easy-english-media/videos/u7-r1.mp4', 'u7r2': 'https://yasserhassan-hup.github.io/easy-english-media/videos/u7-r2.mp4',
            'u8vocab': 'https://yasserhassan-hup.github.io/easy-english-media/videos/u8-vocab.mp4', 'u8g1': 'https://yasserhassan-hup.github.io/easy-english-media/videos/u8-g1.mp4', 'u8g2': 'https://yasserhassan-hup.github.io/easy-english-media/videos/u8-g2.mp4', 'u8r1': 'https://yasserhassan-hup.github.io/easy-english-media/videos/u8-r1.mp4', 'u8r2': 'https://yasserhassan-hup.github.io/easy-english-media/videos/u8-r2.mp4',
            'g6u4vocab': 'https://yasserhassan-hup.github.io/easy-english-media/videos/g6u4-vocab.mp4', 'g6u4g1': 'https://yasserhassan-hup.github.io/easy-english-media/videos/g6u4-g1.mp4', 'g6u4g2': 'https://yasserhassan-hup.github.io/easy-english-media/videos/g6u4-g2.mp4', 'g6u4r1': 'https://yasserhassan-hup.github.io/easy-english-media/videos/g6u4-r1.mp4', 'g6u4r2': 'https://yasserhassan-hup.github.io/easy-english-media/videos/g6u4-r2.mp4',
            'g6u5vocab': 'https://yasserhassan-hup.github.io/easy-english-media/videos/g6u5-vocab.mp4', 'g6u5g1': 'https://yasserhassan-hup.github.io/easy-english-media/videos/g6u5-g1.mp4', 'g6u5g2': 'https://yasserhassan-hup.github.io/easy-english-media/videos/g6u5-g2.mp4', 'g6u5r1': 'https://yasserhassan-hup.github.io/easy-english-media/videos/g6u5-r1.mp4', 'g6u5r2': 'https://yasserhassan-hup.github.io/easy-english-media/videos/g6u5-r2.mp4',
            'g6u6vocab': 'https://yasserhassan-hup.github.io/easy-english-media/videos/g6u6-vocab.mp4', 'g6u6g1': 'https://yasserhassan-hup.github.io/easy-english-media/videos/g6u6-g1.mp4', 'g6u6g2': 'https://yasserhassan-hup.github.io/easy-english-media/videos/g6u6-g2.mp4', 'g6u6r1': 'https://yasserhassan-hup.github.io/easy-english-media/videos/g6u6-r1.mp4', 'g6u6r2': 'https://yasserhassan-hup.github.io/easy-english-media/videos/g6u6-r2.mp4',
            'g7u4vocab': 'https://yasserhassan-hup.github.io/easy-english-media/videos/g7u4-vocab.mp4', 'g7u4g1': 'https://yasserhassan-hup.github.io/easy-english-media/videos/g7u4-g1.mp4', 'g7u4g2': 'https://yasserhassan-hup.github.io/easy-english-media/videos/g7u4-g2.mp4', 'g7u4r1': 'https://yasserhassan-hup.github.io/easy-english-media/videos/g7u4-r1.mp4', 'g7u4r2': 'https://yasserhassan-hup.github.io/easy-english-media/videos/g7u4-r2.mp4',
            'g7u5vocab': 'https://yasserhassan-hup.github.io/easy-english-media/videos/g7u5-vocab.mp4', 'g7u5g1': 'https://yasserhassan-hup.github.io/easy-english-media/videos/g7u5-g1.mp4', 'g7u5g2': 'https://yasserhassan-hup.github.io/easy-english-media/videos/g7u5-g2.mp4', 'g7u5r1': 'https://yasserhassan-hup.github.io/easy-english-media/videos/g7u5-r1.mp4', 'g7u5r2': 'https://yasserhassan-hup.github.io/easy-english-media/videos/g7u5-r2.mp4',
            'g7u6vocab': 'https://yasserhassan-hup.github.io/easy-english-media/videos/g7u6-vocab.mp4', 'g7u6g1': 'https://yasserhassan-hup.github.io/easy-english-media/videos/g7u6-g1.mp4', 'g7u6g2': 'https://yasserhassan-hup.github.io/easy-english-media/videos/g7u6-g2.mp4', 'g7u6r1': 'https://yasserhassan-hup.github.io/easy-english-media/videos/g7u6-r1.mp4', 'g7u6r2': 'https://yasserhassan-hup.github.io/easy-english-media/videos/g7u6-r2.mp4',
            'g12u1lesson': g12u1lesson, 'g12u2lesson': g12u2lesson, 'g12u3lesson': g12u3lesson, 'g12u4lesson': g12u4lesson, 'g12u5lesson': g12u5lesson, 'g12u6lesson': g12u6lesson, 'g12u7lesson': g12u7lesson, 'g12u8lesson': g12u8lesson, 'g12u9lesson': g12u9lesson, 'g12u10lesson': g12u10lesson, 'g12u11lesson': g12u11lesson, 'g12u12lesson': g12u12lesson, 'g12u13lesson': g12u13lesson, 'g12u14lesson': g12u14lesson, 'g12u15lesson': g12u15lesson, 'g12u16lesson': g12u16lesson, 'g12u17lesson': g12u17lesson, 'g12u18lesson': g12u18lesson, 'g12u19lesson': g12u19lesson, 'g12u20lesson': g12u20lesson, 'g9s-gram': vG9SGram, 'g9s-dia': vG9SDia, 'g9u1-gram': vG9U1Gram, 'g9u1-dia': vG9U1Dia, 'g9u2-gram': vG9U2Gram, 'g9u2-dia': vG9U2Dia, 'g9u3-gram': vG9U3Gram, 'g9u3-dia': vG9U3Dia, 'g8u4vocab': 'https://yasserhassan-hup.github.io/easy-english-media/videos/g8u4-vocab.mp4', 'g8u4g1': 'https://yasserhassan-hup.github.io/easy-english-media/videos/g8u4-g1.mp4', 'g8u4g2': 'https://yasserhassan-hup.github.io/easy-english-media/videos/g8u4-g2.mp4', 'g8u4r1': 'https://yasserhassan-hup.github.io/easy-english-media/videos/g8u4-r1.mp4', 'g8u4r2': 'https://yasserhassan-hup.github.io/easy-english-media/videos/g8u4-r2.mp4',
            'g8u5vocab': 'https://yasserhassan-hup.github.io/easy-english-media/videos/g8u5-vocab.mp4', 'g8u5g1': 'https://yasserhassan-hup.github.io/easy-english-media/videos/g8u5-g1.mp4', 'g8u5g2': 'https://yasserhassan-hup.github.io/easy-english-media/videos/g8u5-g2.mp4', 'g8u5r1': 'https://yasserhassan-hup.github.io/easy-english-media/videos/g8u5-r1.mp4', 'g8u5r2': 'https://yasserhassan-hup.github.io/easy-english-media/videos/g8u5-r2.mp4',
            'g8u6vocab': 'https://yasserhassan-hup.github.io/easy-english-media/videos/g8u6-vocab.mp4', 'g8u6g1': 'https://yasserhassan-hup.github.io/easy-english-media/videos/g8u6-g1.mp4', 'g8u6g2': 'https://yasserhassan-hup.github.io/easy-english-media/videos/g8u6-g2.mp4', 'g8u6r1': 'https://yasserhassan-hup.github.io/easy-english-media/videos/g8u6-r1.mp4', 'g8u6r2': 'https://yasserhassan-hup.github.io/easy-english-media/videos/g8u6-r2.mp4',
        };

        // Recorded listening audio (real voices), keyed by unit/exam dialogue.
        (window as any).__DICT = {whale: dctWhale, dolphin: dctDolphin, shark: dctShark, seal: dctSeal, jellyfish: dctJellyfish, octopus: dctOctopus, squid: dctSquid, lobster: dctLobster, oyster: dctOyster, seahorse: dctSeahorse, turtle: dctTurtle, ray: dctRay};
        (window as any).__LIS = {'g7u4d1': laG7u4D1, 'g7u4d2': laG7u4D2, 'g7u4d3': laG7u4D3, 'g7u4d4': laG7u4D4, 'g7u4d5': laG7u4D5, 'g7u5d1': laG7u5D1, 'g7u5d2': laG7u5D2, 'g7u5d3': laG7u5D3, 'g7u5d4': laG7u5D4, 'g7u5d5': laG7u5D5, 'g7u6d1': laG7u6D1, 'g7u6d2': laG7u6D2, 'g7u6d3': laG7u6D3, 'g7u6d4': laG7u6D4, 'g7u6d5': laG7u6D5, 'g7exl1d1': laG7exL1d1, 'g7exl1d2': laG7exL1d2, 'g7exl1d3': laG7exL1d3, 'g7exl1d4': laG7exL1d4, 'g7exl1d5': laG7exL1d5, 'g7exl2': laG7exL2, 
            'gx10a-lis': laGxg10a, 'gx10b-lis': laGxg10b, 'gx11a-lis': laGxg11a, 'gx11b-lis': laGxg11b, 'g12exa': laG12exa, 'g12exb': laG12exb, 'g12exc': laG12exc, 'g12exd': laG12exd, 'g9s-lis': laG9Slis, 'g9u1-lis': laG9U1lis, 'g9u2-lis': laG9U2lis, 'g9u3-lis': laG9U3lis, 'g9ex-lis': laG9exlis, 'g6s1': laG6st1, 'g7s1': laG7st1, 'g8s1': laG8st1, 'g8u4d1': laG8u4D1, 'g8u4d2': laG8u4D2, 'g8u4d3': laG8u4D3, 'g8u4d4': laG8u4D4, 'g8u4d5': laG8u4D5, 'g8u5d1': laG8u5D1, 'g8u5d2': laG8u5D2, 'g8u5d3': laG8u5D3, 'g8u5d4': laG8u5D4, 'g8u5d5': laG8u5D5, 'g8u6d1': laG8u6D1, 'g8u6d2': laG8u6D2, 'g8u6d3': laG8u6D3, 'g8u6d4': laG8u6D4, 'g8u6d5': laG8u6D5, 'g8exl1d1': laG8exL1d1, 'g8exl1d2': laG8exL1d2, 'g8exl1d3': laG8exL1d3, 'g8exl1d4': laG8exL1d4, 'g8exl1d5': laG8exL1d5, 'g8exl2': laG8exL2, 
            'g8exbl1d1': laG8exbL1d1, 'g8exbl1d2': laG8exbL1d2, 'g8exbl1d3': laG8exbL1d3, 'g8exbl1d4': laG8exbL1d4, 'g8exbl1d5': laG8exbL1d5, 'g8exbl2': laG8exbL2, 'g8excl1d1': laG8excL1d1, 'g8excl1d2': laG8excL1d2, 'g8excl1d3': laG8excL1d3, 'g8excl1d4': laG8excL1d4, 'g8excl1d5': laG8excL1d5, 'g8excl2': laG8excL2, 
                        'u5d1': lu5d1, 'u5d2': lu5d2, 'u5d3': lu5d3, 'u5d4': lu5d4, 'u5d5': lu5d5,
            'u6d1': lu6d1, 'u6d2': lu6d2, 'u6d3': lu6d3, 'u6d4': lu6d4, 'u6d5': lu6d5,
            'u7d1': lu7d1, 'u7d2': lu7d2, 'u7d3': lu7d3, 'u7d4': lu7d4, 'u7d5': lu7d5,
            'u8d1': lu8d1, 'u8d2': lu8d2, 'u8d3': lu8d3, 'u8d4': lu8d4, 'u8d5': lu8d5,
            'exl1d1': lex1d1, 'exl1d2': lex1d2, 'exl1d3': lex1d3, 'exl1d4': lex1d4, 'exl1d5': lex1d5,
            'exl2': lex2,
            'g9sem1l1t1': lex9t1, 'g9sem1l1t2': lex9t2, 'g9sem1l1t3': lex9t3, 'g9sem1l1t4': lex9t4, 'g9sem1l1t5': lex9t5, 'g9sem1l2': lex9l2,
            'g6u4d1': laG6u4D1, 'g6u4d2': laG6u4D2, 'g6u4d3': laG6u4D3, 'g6u4d4': laG6u4D4, 'g6u4d5': laG6u4D5, 'g6u5d1': laG6u5D1, 'g6u5d2': laG6u5D2, 'g6u5d3': laG6u5D3, 'g6u5d4': laG6u5D4, 'g6u5d5': laG6u5D5, 'g6u6d1': laG6u6D1, 'g6u6d2': laG6u6D2, 'g6u6d3': laG6u6D3, 'g6u6d4': laG6u6D4, 'g6u6d5': laG6u6D5, 'g6exl1d1': laG6exL1d1, 'g6exl1d2': laG6exL1d2, 'g6exl1d3': laG6exL1d3, 'g6exl1d4': laG6exL1d4, 'g6exl1d5': laG6exL1d5, 'g6exl2': laG6exL2, 'g6sem1l1d1': laG6sem1l1d1, 'g6sem1l1d2': laG6sem1l1d2, 'g6sem1l1d3': laG6sem1l1d3, 'g6sem1l1d4': laG6sem1l1d4, 'g6sem1l1d5': laG6sem1l1d5, 'g6sem1l2': laG6sem1l2,
            'exbl1d1': la_exb_l1d1, 'exbl1d2': la_exb_l1d2, 'exbl1d3': la_exb_l1d3, 'exbl1d4': la_exb_l1d4, 'exbl1d5': la_exb_l1d5, 'exbl2': la_exb_l2, 'excl1d1': la_exc_l1d1, 'excl1d2': la_exc_l1d2, 'excl1d3': la_exc_l1d3, 'excl1d4': la_exc_l1d4, 'excl1d5': la_exc_l1d5, 'excl2': la_exc_l2, 'g6exbl1d1': la_g6exb_l1d1, 'g6exbl1d2': la_g6exb_l1d2, 'g6exbl1d3': la_g6exb_l1d3, 'g6exbl1d4': la_g6exb_l1d4, 'g6exbl1d5': la_g6exb_l1d5, 'g6exbl2': la_g6exb_l2, 'g6excl1d1': la_g6exc_l1d1, 'g6excl1d2': la_g6exc_l1d2, 'g6excl1d3': la_g6exc_l1d3, 'g6excl1d4': la_g6exc_l1d4, 'g6excl1d5': la_g6exc_l1d5, 'g6excl2': la_g6exc_l2,
        };

        (window as any).__EXPDF = { g5a: g5aExamPdf, g5b: g5bExamPdf, g5c: g5cExamPdf, g6a: g6aExamPdf, g6b: g6bExamPdf, g6c: g6cExamPdf, g7a: g7aExamPdf, g7handbook: g7HandbookPdf, g8a: g8aExamPdf, g8b: g8bExamPdf, g8c: g8cExamPdf, g7st1: g7st1ExamPdf, g7st2: g7st2ExamPdf, g7st3: g7st3ExamPdf, g7st4: g7st4ExamPdf, g7st5: g7st5ExamPdf };

        start();
    }, []);

    return <div className="ehub" dangerouslySetInnerHTML={{ __html: appBody }} />;
}
