// pruebas/regresion.js
// Cinco hogares sin metas: mismas pantallas y mismas escrituras que la versión anterior
const L=require('./telefono');const A=process.argv[2],N=require('path').join(__dirname,'..');if(!A){console.log('Falta la carpeta de la versión anterior: node pruebas/regresion.js <carpeta>');process.exit(1)};let ok=0,mal=0;const C=(n,v,x)=>{if(v)ok++;else{mal++;console.log('✗',n,x===undefined?'':JSON.stringify(x).slice(0,600))}};const W=ms=>new Promise(r=>setTimeout(r,ms));let P=9200;
const lim=h=>h.replace(/-[A-Za-z0-9_-]{19}/g,'ID').replace(/\d\d:\d\d\s[ap]\.\sm\./g,'HH').replace(/"ts":"[^"]*"/g,'TS').replace(/"en":\d+/g,'EN').replace(/v2-\d+/g,'V').replace(/build \d+/g,'B');
const hogares={familia:()=>L.datos(),pareja:()=>L.datos('pareja'),solo:()=>L.datos('soltero',false),sinplan:()=>{const d=L.datos();delete d.hogares.AAAAAA.pl;return d},
 historia:()=>{const d=L.datos(),h=d.hogares.AAAAAA,n=new Date();for(let i=1;i<6;i++){const x=new Date(n.getFullYear(),n.getMonth()-i,1),y=x.getFullYear(),mm=String(x.getMonth()+1).padStart(2,'0');const Y=h.daily[y]=h.daily[y]||{};Y[mm]={};for(let k=1;k<9;k++)Y[mm]['0'+k]={['a'+k]:{amount:40000*k,category:k%3?'🧺 Alimentación':'🐷 Ahorro',item:k%3?'Aseo y Víveres':'Ahorro Programado',note:'n&'+k,who:k%2?'Jaime':'ANNY',ts:x.toISOString()}}}return d}};
async function corre(root,mk,off){const b=await L.browser(),s=L.srv(mk(),root,P);P+=2;const p=await L.tel(b,s,'ja',root);const o={};
 const toma=async(n,sel)=>{await W(500);o[n]=lim(await p.evaluate(x=>document.querySelector(x).innerHTML,sel))};
 await toma('gastos0','#hoy-g');await p.fill('#dAmt','25.000');await p.selectOption('#dCat','🐷 Ahorro');await p.click('#hoy-g .btn-primario');await W(500);
 await p.fill('#dAmt','12000');await p.selectOption('#dCat','🧺 Alimentación');await p.fill('#dNote','pan & "queso"');await p.click('#hoy-g .btn-primario');await toma('gastos1','#hoy-g');
 await p.locator('#dList .ditem',{hasText:'Ahorro Programado'}).first().click();o.modal=await p.evaluate(()=>document.querySelector('#dailyEditModal .ventana').innerText);await p.fill('#deAmt','30000');await p.click('#dailyEditModal .btn-primario');await W(300);
 await p.locator('#dList .ditem',{hasText:'Ahorro Programado'}).first().click();await p.click('#deBorrar');await W(300);await p.click('text=Deshacer');await toma('gastos2','#hoy-g');
 if(off){await p.red(false);await p.fill('#dAmt','7000');await p.click('#hoy-g .btn-primario');await p.locator('#dList .ditem',{hasText:'Ahorro Programado'}).first().click();await p.fill('#deAmt','31000');await p.click('#dailyEditModal .btn-primario');o.franja=await p.textContent('#offlineBanner');await p.red(true);await p.waitForFunction(()=>oqSize()===0,null,{timeout:60000});await toma('gastos3','#hoy-g')}
 await p.click('#tab-m');await toma('como','#pm');await p.click('#tab-x');await W(700);await toma('analisis','#px');await p.evaluate(()=>abrirConfig());await W(500);await toma('config','#pc');await p.evaluate(()=>cerrarConfig());
 await p.click('#tab-d');await p.click('#hoyt-p');await toma('pend','#hoy-p');
 o.log=lim(JSON.stringify(s.log.map(l=>[l.a,l.p,l.d,l.al])));o.errs=p.errs.filter(e=>!/loadDailyPath/.test(e)).join();
 if(root===N){await p.click('#hoyt-t');o._t=await p.textContent('#hoy-t')}await b.close();return o}
(async()=>{for(const h in hogares){const off=h==='familia';const [x,y]=await Promise.all([corre(A,hogares[h],off),corre(N,hogares[h],off)]);for(const k in x)C(h+' '+k,x[k]===y[k],[x[k].slice(0,250),y[k].slice(0,250)]);
  if(h==='solo')C('solo tuteo',/¿Para qué quieres guardar\?/.test(y._t)&&!/quieren|Ponen/.test(y._t))}
 // solo, sin plan, 330
 const b=await L.browser();let s=L.srv(hogares.solo(),N,9300);let p=await L.tel(b,s,'ja',N,{w:330,h:600});await p.click('#hoyt-t');const cre=async()=>{await p.click('#hoy-t >> text=＋ Nueva meta');await p.fill('#meNombre','Moto');await p.fill('#meMonto','9000000');await p.fill('#meYa','100000');await p.click('#metaModal .btn-primario');await W(300);await p.click('.meta-cab');await W(100)};await cre();
 let t=await p.textContent('#hoy-t');C('solo textos',/planeaste ahorrar/.test(t)&&/llegas/.test(t)&&!/planearon|Llevan|tenían| · Jaime/.test(t),t);
 // el plan cambia en Config y con el mes de Cómo vamos
 await p.click('#tab-m');await p.click('#pm .mb >> nth=1');await W(400);await p.click('#tab-d');await p.click('#hoyt-t');await W(200);C('otro mes en Cómo vamos no cambia el plan',/\$600\.000/.test(await p.textContent('#hoy-t .aviso')));
 s=L.srv(hogares.sinplan(),N,9310);p=await L.tel(b,s,'ja',N,{w:330,h:600});await p.click('#hoyt-t');await cre();t=await p.textContent('#hoy-t .aviso');C('sin ahorro planeado',/Todavía no tienen un ahorro planeado/.test(t),t);
 // reglas viejas: avisa y no deja nada a medias
 s=L.srv(L.datos(),N,9320);s.rules=JSON.parse(JSON.stringify(s.rules));delete s.rules.rules.hogares.$codigoHogar.metas;p=await L.tel(b,s,'ja',N);await p.click('#hoyt-t');await p.click('text=＋ Nueva meta');await p.fill('#meNombre','X');await p.fill('#meMonto','5');await p.click('#metaModal .btn-primario');await W(400);t=await p.textContent('#hoy-t');C('reglas viejas avisa',/No se pudo guardar/.test(t)&&!s.data.hogares.AAAAAA.metas,t);
 console.log(ok,'bien',mal,'mal');process.exit()})().catch(e=>{console.log(ok,mal,e);process.exit(1)});
