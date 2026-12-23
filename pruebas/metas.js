// pruebas/metas.js
// Metas: guardar, editar, borrar y deshacer en los dos lados, con y sin conexión; colchón, usos, cumplidas y pasos
const L=require('./telefono');const R=require('path').join(__dirname,'..');let ok=0,mal=0;const C=(n,v,x)=>{if(v)ok++;else{mal++;console.log('✗',n,x===undefined?'':JSON.stringify(x))}};
const H=s=>s.data.hogares.AAAAAA;const W=ms=>new Promise(r=>setTimeout(r,ms));
const d=new Date(),dia=s=>{const n=new Date();return (((H(s).daily||{})[n.getFullYear()]||{})[String(n.getMonth()+1).padStart(2,'0')]||{})[String(n.getDate()).padStart(2,'0')]||{}};
// invariante: todo gasto con meta existente tiene su aporte igual, y al revés
const cuadra=s=>{const g=dia(s),m=H(s).metas||{};const r=[];for(const i in g)if(g[i].meta&&m[g[i].meta]){const a=(m[g[i].meta].aportes||{})[i];if(!a||a.monto!==g[i].amount)r.push(['g',i])}
 for(const k in m)for(const i in m[k].aportes||{})if(!g[i]||g[i].meta!==k||g[i].amount!==m[k].aportes[i].monto)r.push(['a',i]);return r.length?r:null};
const sube=async p=>{await p.waitForFunction(()=>oqSize()===0,null,{timeout:70000}).catch(()=>{});await W(800)};
(async()=>{const b=await L.browser(),s=L.srv(L.datos(),R,9100);
 const j=await L.tel(b,s,'ja',R),a=await L.tel(b,s,'an',R,{w:330,h:600});
 await j.click('#hoyt-t');
 const crear=async(p,n,m,ya,imp,mes)=>{await p.click('#hoy-t >> text=＋ Nueva meta');if(imp)await p.click('#meImpSi');if(n)await p.fill('#meNombre',n);await p.locator('#meMonto').pressSequentially(m);if(ya)await p.locator('#meYa').pressSequentially(ya);if(mes!=null)await p.evaluate(x=>{const h=new Date();const t=h.getFullYear()*12+h.getMonth()+x;document.getElementById('meMes').value=t%12;document.getElementById('meAnio').value=Math.floor(t/12);ritmoMeta()},mes);};
 await j.click('#hoy-t >> text=＋ Nueva meta');await j.click('#metaModal .btn-primario');C('errores de campos',await j.locator('#metaModal .campo-error').count()===2);await j.click('#meCancelar');
 await crear(j,'Paseo <b>de</b> mitad de año','3000000','200000',false,6);
 C('miles al escribir',await j.inputValue('#meMonto')==='3.000.000');C('ritmo',/Son \$467\.000 al mes, durante 6 meses/.test(await j.textContent('#meRitmo')),await j.textContent('#meRitmo'));
 await j.click('#metaModal .btn-primario');await W(300);
 let id=Object.keys(H(s).metas)[0];C('meta guardada',H(s).metas[id].monto===3e6&&H(s).metas[id].ya===2e5&&H(s).metas[id].por==='ja',H(s).metas);
 await a.click('#hoyt-t');C('Anny la ve',/Paseo <b>de<\/b>/.test(await a.textContent('#hoy-t')));
 C('aviso alcanza',/les alcanza/.test(await j.textContent('#hoy-t')),await j.textContent('#hoy-t'));
 // guardar plata
 const guardar=async(p,v)=>{await p.click('#hoy-t >> text=Guardar plata >> nth=0');if(v){await p.fill('#mePlata','');await p.locator('#mePlata').pressSequentially(v)}await p.click('#metaModal .btn-primario');await W(300)};
 await guardar(j,'400000');let g=Object.keys(dia(s)).filter(i=>dia(s)[i].meta);C('en los dos lados',g.length===1&&dia(s)[g[0]].amount===4e5&&dia(s)[g[0]].item==='Ahorro Programado'&&!cuadra(s),[g,cuadra(s)]);
 C('una sola escritura',s.log.filter(l=>l.a==='m'&&Object.keys(l.d).some(k=>k.startsWith('daily'))&&Object.keys(l.d).some(k=>k.includes('aportes'))).length===1);
 C('ahorro cuenta en el mes',await j.evaluate(()=>dailyTotals['Ahorro'])===4e5);
 await j.click('text=Deshacer');await W(300);C('deshacer guardar',!Object.values(dia(s)).some(x=>x.meta)&&!cuadra(s)&&!H(s).metas[id].aportes);
 await guardar(j,'400000');await j.click('#hoyt-g');
 const fila=p=>p.locator('#dList .ditem',{hasText:'Paseo'});C('sin inyección',await j.locator('#dList b').count()===0);
 // editar desde Gastos
 const editar=async(p,v,extra)=>{await fila(p).first().click();await p.fill('#deAmt',v);if(extra)await extra();await p.click('#dailyEditModal .btn-primario');await W(300)};
 await fila(j).click();C('dice de qué meta',await j.isVisible('#deMeta'));await j.click('#dailyEditModal .cfg-modal-close');
 await j.locator('#dList .ditem',{hasText:'Víveres'}).click();C('un gasto normal no lo dice',!await j.isVisible('#deMeta'));await j.click('#dailyEditModal .cfg-modal-close');
 await editar(j,'350.000');C('editar: dos lados',Object.values(H(s).metas[id].aportes)[0].monto===35e4&&!cuadra(s));
 await a.click('#hoyt-g');await editar(a,'360000');C('edita Anny: por sigue siendo Jaime',Object.values(H(s).metas[id].aportes)[0].por==='ja'&&Object.values(H(s).metas[id].aportes)[0].monto===36e4&&!cuadra(s));
 // borrar y deshacer
 await fila(j).click();await j.click('#deBorrar');await W(400);C('borrar: dos lados',!H(s).metas[id].aportes&&!Object.values(dia(s)).some(x=>x.meta));
 await j.click('text=Deshacer');await W(400);C('deshacer borrar: dos lados',Object.values(H(s).metas[id].aportes||{}).length===1&&!cuadra(s));
 // sin conexión
 await j.red(false);await editar(j,'300000');C('sin red: local en Gastos',/300\.000/.test(await fila(j).textContent()));await j.click('#hoyt-t');C('sin red: local en la meta',/500\.000/.test(await j.textContent('#hoy-t')),await j.textContent('#hoy-t'));
 C('sin red: el servidor no cambió',Object.values(H(s).metas[id].aportes)[0].monto===36e4);
 await guardar(j,'100000');await guardar(j,'70000');await j.click('text=Deshacer');await W(200);
 await j.click('#hoyt-g');await fila(j).first().click();await j.click('#deBorrar');await W(300);C('sin red no borra y avisa',await j.isVisible('#dailyEditModal .aviso.alerta'));await j.click('#dailyEditModal .cfg-modal-close');
 
 await j.red(true);await sube(j);C('al volver: dos lados',!cuadra(s)&&Object.values(H(s).metas[id].aportes).map(x=>x.monto).sort().join()==='100000,300000',[cuadra(s),H(s).metas[id].aportes]);
 C('cola vacía',await j.evaluate(()=>oqSize())===0);
 // sin conexión, cerrar y reabrir
 await j.red(false);await j.click('#hoyt-t');await guardar(j,'50000');const cola=await j.evaluate(()=>localStorage.getItem('fp_offline_queue'));C('queda en la cola',/50000/.test(cola));
 await j.close();s.vuelve('ja');const j2=await L.tel(b,s,'ja',R,{init:`if(!sessionStorage.x){sessionStorage.x=1;localStorage.setItem('fp_offline_queue',${JSON.stringify(cola)})}`});await sube(j2);
 C('reabrir: sube los dos lados',Object.values(H(s).metas[id].aportes).some(x=>x.monto===5e4)&&!cuadra(s));
 // deshacer un borrado, sin red
 await fila(j2).first().click();await j2.click('#deBorrar');await W(400);await j2.red(false);await j2.click('text=Deshacer');await W(300);await j2.red(true);await sube(j2);C('deshacer borrado sin red',Object.keys(H(s).metas[id].aportes).length===3&&!cuadra(s),H(s).metas[id].aportes);
 // cambiar de categoría
 const n0=Object.keys(H(s).metas[id].aportes).length;await editar(j2,'50000',()=>j2.selectOption('#deCat','🧺 Alimentación'));C('deja de ser ahorro: sale de la meta',Object.keys(H(s).metas[id].aportes).length===n0-1&&!cuadra(s)&&Object.values(dia(s)).some(x=>x.note.startsWith('Paseo')&&!x.meta),dia(s));
 // la otra borra la meta mientras este edita sin red
 await a.click('#hoyt-t');const copia=JSON.parse(JSON.stringify(H(s).metas[id]));
 await j2.red(false);const eb=await fila(j2).count();const conM=j2.locator('#dList .ditem',{hasText:'🐷'});await conM.first().click();await j2.fill('#deAmt','111111');await j2.click('#dailyEditModal .btn-primario');await W(200);
 await a.click('.meta-cab');await a.waitForTimeout(100);await a.click('text=Editar meta');await a.click('#meBorrar');await W(400);C('meta borrada, gastos quedan',!H(s).metas&&Object.values(dia(s)).filter(x=>x.meta).length===2);
 await j2.red(true);await sube(j2);C('la edición del gasto no se pierde',Object.values(dia(s)).some(x=>x.amount===111111)&&!H(s).metas,dia(s));C('cola vacía 2',await j2.evaluate(()=>oqSize())===0);
 await conM.first().click();C('sin meta no lo dice',!await j2.isVisible('#deMeta'));await j2.fill('#deAmt','222222');await j2.click('#dailyEditModal .btn-primario');await W(300);C('editar huérfano',Object.values(dia(s)).some(x=>x.amount===222222)&&!H(s).metas);
 // guardar en una meta que ya no existe: ni gasto ni aporte
 s.log.length=0;
 await j2.click('#hoyt-t');await crear(j2,'Carro','1000000','',false,0);await j2.click('#metaModal .btn-primario');await W(300);id=Object.keys(H(s).metas)[0];C('este mes',/para llegar este mes/.test(await j2.textContent('#hoy-t')));
 await j2.red(false);await guardar(j2,'77777');await a.waitForTimeout(100);await a.click('#hoy-t .meta-cab');await a.click('text=Editar meta');await a.click('#meBorrar');await W(300);await j2.red(true);await sube(j2);
 C('ni gasto ni aporte',!Object.values(dia(s)).some(x=>x.amount===77777)&&!H(s).metas);C('avisa',/No se pudo guardar/.test(await j2.textContent('#hoy-t')),await j2.textContent('#hoy-t'));C('cola vacía 3',await j2.evaluate(()=>oqSize())===0);
 // colchón
 await crear(a,'','1000000','300000',true,12);C('nombre del colchón',await a.inputValue('#meNombre')==='Colchón para imprevistos');await a.waitForTimeout(100);await a.click('#metaModal .btn-primario');await W(300);id=Object.keys(H(s).metas)[0];
 await guardar(a,'700000');C('fondo emergencia',Object.values(dia(s)).some(x=>x.item==='Fondo Emergencia'&&x.amount===7e5));C('colchón completo',/Su colchón está completo/.test(await a.textContent('#hoy-t')));
 await a.click('#hoy-t >> text=Usar plata');await a.fill('#meQue','Nevera');await a.locator('#meUso').pressSequentially('2000000');await a.click('#metaModal .btn-primario');C('no más de lo que queda',/Solo quedan \$1\.000\.000/.test(await a.textContent('#meCuerpo')));
 await a.fill('#meUso','400000');await a.click('#metaModal .btn-primario');await W(300);C('uso guardado, barra baja',/Tienen \$600\.000/.test(await a.textContent('#hoy-t'))&&Object.values(H(s).metas[id].usos)[0].monto===4e5);C('usar no va a Gastos',!Object.values(dia(s)).some(x=>x.amount===4e5));
 // cumplida
 await crear(a,'Regalos','500000','500000',false,3);await a.click('#metaModal .btn-primario');await W(200);C('llegaron',/¡Llegaron!/.test(await a.textContent('#hoy-t')));
 await a.click('.meta-cab:has-text("Regalos")');await a.click('text=Pasar a Cumplidas');await W(200);C('en cumplidas',/Cumplidas · 1/.test(await a.textContent('#hoy-t')));await a.click('text=Deshacer');await W(200);C('deshacer cumplida',!/Cumplidas/.test(await a.textContent('#hoy-t')));
 await a.locator('[data-meta]:has-text("Regalos") >> text=Usar plata').click();await a.fill('#meQue','Todo');await a.fill('#meUso','500000');await a.click('#metaModal .btn-primario');await W(200);C('usada del todo: pasa sola',/Cumplidas · 1/.test(await a.textContent('#hoy-t')));
 // pasos y no cortar lo escrito
 await a.click('.meta-cab:has-text("Colch")');await a.fill('#mtPaso','Abrir cuenta');await a.keyboard.press('Enter');await W(200);C('paso',Object.values(H(s).metas[id].pasos)[0].titulo==='Abrir cuenta');
 await a.locator('#mtPaso').pressSequentially('Pregun');await j2.evaluate(i=>escribirMetas({[`metas/${i}/nombre`]:'Colchón nuevo'}),id);await W(300);await a.keyboard.type('tar');C('no corta lo escrito',await a.inputValue('#mtPaso')==='Preguntar',[await a.inputValue('#mtPaso'),await a.evaluate(()=>document.activeElement.id)]);
 await a.click('.meta-paso .btn');await W(500);C('Agregar tras cambio ajeno',Object.keys(H(s).metas[id].pasos).length===2&&/Colchón nuevo/.test(await a.textContent('#hoy-t')));
 await a.click('.pend-check >> nth=0');await W(200);C('marcar paso',Object.values(H(s).metas[id].pasos).some(p=>p.hecho));
 // editar meta, borrar y deshacer
 await a.click('text=Editar meta');await a.fill('#meNombre','Colchón B');await a.click('#metaModal .btn-primario');await W(200);C('editar conserva lo demás',H(s).metas[id].nombre==='Colchón B'&&H(s).metas[id].imprevistos&&H(s).metas[id].usos&&H(s).metas[id].aportes);
 const O=x=>x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,O(x[k])])):x;const an=JSON.stringify(O(H(s).metas[id]));await a.click('text=Editar meta');await a.click('#meBorrar');await W(300);C('borrada',!H(s).metas[id]);await a.click('text=Deshacer');await W(300);C('deshacer borrar meta',JSON.stringify(O(H(s).metas[id]))===an,[an,H(s).metas[id]]);
 // cursor en miles
 await a.click('text=＋ Nueva meta');await a.locator('#meMonto').pressSequentially('1234567');await a.evaluate(()=>{const e=document.getElementById('meMonto');e.setSelectionRange(3,3)});await a.keyboard.type('9');C('cursor',await a.inputValue('#meMonto')==='12.934.567'&&await a.evaluate(()=>meMonto.selectionStart)===4,[await a.inputValue('#meMonto'),await a.evaluate(()=>meMonto.selectionStart)]);await a.click('#meCancelar');
 // desbordes y táctil
 for(const[p,n]of[[a,330],[j2,390]]){for(const t of['g','p','t']){await p.click('#hoyt-'+t);C('desborde '+n+t,await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));}
  const ch=await p.evaluate(()=>[...document.querySelectorAll('#hoy-t button,#hoy-t input')].filter(e=>e.offsetParent&&e.offsetHeight<44).map(e=>e.className));C('44px '+n,!ch.length,ch);}
 await a.evaluate(()=>{document.getElementById('hoyt-n').textContent='Pendientes · 12'});C('módulos en 330',await a.evaluate(()=>[...document.querySelectorAll('#pd .subpestana')].every(e=>e.scrollWidth<=e.clientWidth&&e.offsetHeight<60)&&new Set([...document.querySelectorAll('#pd .subpestana')].map(e=>e.offsetHeight)).size===1),await a.evaluate(()=>[...document.querySelectorAll('#pd .subpestana')].map(e=>[e.scrollWidth,e.clientWidth,e.offsetHeight])));
 await a.evaluate(()=>scrollTo(0,0));
 const e=[...j.errs,...j2.errs,...a.errs].filter(x=>!/guardar|escribirMetas|syncOffline|dailyEditModal|conLimite|loadDailyPath/.test(x));C('sin errores',!e.length,e);
 console.log(ok,'bien',mal,'mal');await b.close();process.exit()})().catch(e=>{console.log(ok,mal,e);process.exit(1)});
