// pruebas/ayudas.js
// Las ayudas de la primera vez (DA-53): una por pantalla, una sola vez, por persona, y sin estorbar
const L=require('./telefono');const R=require('path').join(__dirname,'..');let ok=0,mal=0;const C=(n,v,x)=>{if(v)ok++;else{mal++;console.log('✗',n,x===undefined?'':JSON.stringify(x).slice(0,600))}};const W=ms=>new Promise(r=>setTimeout(r,ms));
const T=async p=>{await W(150);const n=await p.locator('.globo-caja').count();return n>1?'DOS':n?(await p.innerText('.globo-caja')).replace(/\s+/g,' ').replace(/\u00a0/g,' '):''};
const IR={g:"go('d');irHoy('g')",p:"irHoy('p')",t:"irHoy('t')",m:"go('m')",sem:"go('x');goAn('sem')",ten:"goAn('ten')",hor:"goAn('hor')",who:"goAn('who')",c:'abrirConfig()'};
const TIT={g:'Anota aquí cada gasto',p:'Apunta lo que hay que hacer',t:'Ahorrar para algo o salir de una deuda',m:'Cómo va su reto',sem:'En qué se va la plata',ten:'¿Gastan más o menos que antes?',hor:'Los gastos pequeños, sumados',who:'Qué parte pagó cada uno',c:'El presupuesto y los datos del hogar'};
const A={ayudas:true};
(async()=>{const b=await L.browser(),s=L.srv(L.datos(),R,10000),j=await L.tel(b,s,'ja',R,A),a=await L.tel(b,s,'an',R,{...A,w:330,h:640});const n0=s.log.length;
 for(const [p,n,otro]of[[j,390,'Anny'],[a,330,'Jaime']])for(const k in IR){await p.evaluate(IR[k]);const t=await T(p);await W(k==='c'?400:0);C(`${n} ${k}`,t.startsWith(TIT[k])&&t.endsWith('Entendido'),t);if(k==='g')C(n+' nombra a la otra persona',t.toLowerCase().includes(otro.toLowerCase()+' también'),t);
  C(`${n} ${k}: cabe y se toca`,await p.evaluate(()=>{const c=document.querySelector('.globo-caja'),r=c.getBoundingClientRect(),b=c.querySelector('.btn');return r.left>=0&&r.right<=innerWidth&&c.scrollWidth<=c.clientWidth&&b.offsetHeight>=44&&document.documentElement.scrollWidth<=innerWidth}));if(k==='c')await p.evaluate('cerrarConfig()')}
 C('mirarlas no escribe nada en el hogar',s.log.length===n0,s.log.slice(n0));
 // no mueve la pantalla ni tapa el formulario
 await j.evaluate(IR.g);C('no tapa el formulario',await j.evaluate(()=>document.querySelector('.globo-caja').getBoundingClientRect().top>=document.querySelector('.daily-form .btn').getBoundingClientRect().bottom));
 const alto=await j.evaluate(()=>dList.getBoundingClientRect().top+scrollY);await j.click('.globo-caja .btn');C('no mueve la pantalla',await j.evaluate(()=>dList.getBoundingClientRect().top+scrollY)===alto);
 C('Entendido: no vuelve',await T(j)==='');await j.evaluate(IR.p);C('las otras siguen',(await T(j)).startsWith(TIT.p));await j.evaluate(IR.g);C('ni al regresar',await T(j)==='');C('por persona: a Anny le sigue saliendo',(await a.evaluate(IR.g),await T(a)).startsWith(TIT.g));
 // se va sola al usar la pantalla, salvo con error
 await a.click('.daily-form .btn-primario');C('con error se queda',(await T(a)).startsWith(TIT.g)&&await a.locator('#err-dAmt').count()===1);await a.fill('#dAmt','9000');await a.click('.daily-form .btn-primario');C('al registrar se va',await T(a)==='');C('y el gasto quedó',await a.locator('#dList .ditem',{hasText:'9.000'}).count()===1);
 await a.evaluate(IR.p);await a.click('#pnMas');C('al abrir el formulario, el globo va debajo',await a.evaluate(()=>document.querySelector('.globo').previousElementSibling.id)==='pnForm');await a.click('.pend-ya .btn >> nth=0');C('Pendientes con error se queda',(await T(a)).startsWith(TIT.p));await a.fill('#pnTit','Cita médica 3 pm');await a.click('.pend-ya .btn >> nth=0');await W(300);C('la hora del ejemplo sí se entiende',await T(a)===''&&Object.values(H(s).pendientes||{})[0].hora==='15:00',H(s).pendientes);
 await a.evaluate(IR.t);await a.click('#hoy-t >> text=＋ Nueva meta');await W(100);C('Metas: se va y abre la ventana',await a.locator('.globo-caja').count()===0&&await a.isVisible('#metaModal'));await a.fill('#meNombre','X');await a.fill('#meMonto','1000');await a.click('#metaModal .btn-primario');
 // con metas, el globo va arriba
 await j.evaluate(IR.t);await W(200);C('con metas va arriba',(await T(j)).startsWith(TIT.t)&&await j.evaluate(()=>document.querySelector('.globo').previousElementSibling.matches('.subpestanas')));
 // cerrar Configuración devuelve la de la pantalla; verlas otra vez
 await j.evaluate(IR.p);await j.evaluate(IR.c);await W(400);await j.click('.globo-caja .btn');C('Configuración, vista',await T(j)==='');await j.evaluate("cfgAbrir('acc')");await j.click('text=Ver las ayudas otra vez');await W(400);C('Ver las ayudas otra vez',(await T(j)).startsWith(TIT.g)&&!await j.isVisible('#pc')&&await j.isVisible('#hoy-g'));
 // al reabrir la app se acuerda
 await j.click('.globo-caja .btn');await j.reload();await j.waitForFunction(()=>typeof pendEstado!=='undefined'&&pendEstado==='ok');await W(300);await j.evaluate(IR.g);C('al reabrir se acuerda',await T(j)==='');
 // hogares: solo, sin nadie más todavía, tres personas, sin reto
 const abre=async(d,P)=>L.tel(b,L.srv(d,R,P),'ja',R,A);
 let p=await abre(L.datos('soltero',false),10010),todo='';for(const k in IR){await p.evaluate(IR[k]);todo+=await T(p)+' | '}C('Solo: de tú y sin nadie más',!/gastaron|planearon|Gastan |los dos|Me encargo|también lo|su reto|les dice|cada uno anota|parejos|otra persona/.test(todo),todo);
 p=await abre(L.datos('pareja',false),10020);await p.evaluate(IR.g);C('sin unirse todavía: no nombra a nadie',!/también/.test(await T(p)));await p.evaluate(IR.c);C('y Configuración habla del código',/Con el código de Mi hogar se une la otra persona/.test(await T(p)),await T(p));
 let d=L.datos();d.hogares.AAAAAA.miembros.lu={nombre:'Lucía',rol:'miembro'};p=await abre(d,10030);await p.evaluate(IR.g);C('tres personas',/Los demás también/.test(await T(p)));await p.evaluate(IR.c);C('tres: todos',/lo ven todos/.test(await T(p)));
 d=L.datos();delete d.hogares.AAAAAA.meta.reto;p=await abre(d,10040);await p.evaluate(IR.m);C('sin reto, en Cómo vamos no sale',await T(p)==='');
 // un teléfono que no deja guardar
 const s5=L.srv(L.datos(),R,10050);p=await L.tel(b,s5,'ja',R,{...A,init:"Storage.prototype.setItem=function(){throw new Error('lleno')}"});await p.click('.globo-caja .btn');await p.evaluate(IR.p);await p.evaluate(IR.g);C('sin poder guardar: no insiste',await T(p)==='');
 const e=[...j.errs,...a.errs].filter(x=>!/loadDailyPath/.test(x));C('sin errores',!e.length,e);console.log(ok,'bien',mal,'mal');process.exit()})().catch(e=>{console.log(ok,mal,e);process.exit(1)});
function H(s){return s.data.hogares.AAAAAA}
