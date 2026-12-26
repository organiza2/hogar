// pruebas/semana.js
// La semana al abrir, los pagos de cada mes y Me encargo siempre (DA-55): dos teléfonos, las reglas del repo y el reloj fijo
const L=require('./telefono');const {S}=require('./servidor');const fs=require('fs'),R=require('path').join(__dirname,'..');let ok=0,mal=0;
const C=(n,v,x)=>{if(v)ok++;else{mal++;console.log('✗',n,x===undefined?'':JSON.stringify(x).slice(0,700))}};const W=ms=>new Promise(r=>setTimeout(r,ms));
const reloj=(y,m,d)=>`{const D0=Date,off=new D0(${y},${m-1},${d},10).getTime()-D0.now();window.Date=class extends D0{constructor(...a){a.length?super(...a):super(D0.now()+off)}static now(){return D0.now()+off}}}`;
const SAB=reloj(2026,12,26),en=+new Date(2026,9,1),F='2026-12-',YA={init:SAB+"try{localStorage.setItem('semana_AAAAAA','1')}catch(e){}"};
const P={a:{titulo:'Devolver el libro',por:'an',en,fecha:F+'25'},b:{titulo:'Recoger a la niña',por:'an',en,fecha:F+'26',hora:'15:00'},c:{titulo:'Comprar pilas',por:'ja',en,fecha:F+'26',encargos:{[F+'26']:'ja'}},
 e:{titulo:'Llevar la cartulina',por:'an',en,fecha:F+'27',encargos:{[F+'27']:'an'}},v:{titulo:'Pagar el agua',por:'an',en,fecha:F+'24',encargos:{[F+'24']:'an'}},g:{titulo:'Natación',por:'ja',en,dias:'lu,mi',hora:'16:00'},
 j:{titulo:'Pagar energía',por:'ja',en,mes:29,siempre:'ja',hechos:{'2026-11-29':{por:'ja',en}}},k:{titulo:'Pagar ruta',por:'an',en,mes:31,hechos:{'2026-11-30':{por:'an',en}}},z:{titulo:'Revisión del gas',por:'ja',en,fecha:'2027-01-20'}};
const datos=(x=P,...h)=>{const d=L.datos(...h);if(x)d.hogares.AAAAAA.pendientes=JSON.parse(JSON.stringify(x));return d};
const N=s=>s.data.hogares.AAAAAA.pendientes||{};const T=async p=>{await W(120);return(await p.innerText('#pnLista')+'\n'+(await p.isVisible('#pnAparte')?await p.innerText('#pnAparte'):'')).replace(/\u00a0/g,' ').replace(/\s*\n\s*/g,' | ').replace(/^🗓️ | \| $/g,'')};
const en_=p=>p.evaluate(()=>['p','g','t'].find(s=>!document.getElementById('hoy-'+s).classList.contains('oculto')));
const fila=(p,t)=>p.locator('.pend-fila',{hasText:t}).first();
const mesA=async(p,t,dia)=>{await fila(p,t).locator('.pend-info').click();if(!await p.locator('#peMes').count()){await p.click('#peCuando >> text=Se repite');await p.click('#peExtra >> text=Cada mes')}await p.selectOption('#peMes',String(dia));await p.click('#pendModal .btn-primario');await W(200)};
(async()=>{const b=await L.browser();let s=L.srv(datos(),R,11000);const j=await L.tel(b,s,'ja',R,YA),a=await L.tel(b,s,'an',R,{...YA,w:330,h:640});
 // la semana de cada uno
 C('abre en Pendientes',await en_(j)==='p'&&await en_(a)==='p');let t=await T(j);
 C('títulos y orden',/^Tu semana \| QUEDÓ PENDIENTE \| Devolver el libro.*HOY \|.*Recoger.*Comprar pilas \| Tuyo.*LUNES 28.*Natación.*MARTES 29.*Pagar energía.*MIÉRCOLES 30.*Natación.*JUEVES 31.*Pagar ruta/i.test(t),t);
 C('lo de Anny, en una línea, y su atraso no se avisa',/ANNY se encarga de 2 cosas/i.test(t)&&!/cartulina|agua/.test(t),t);C('lo demás va en su caja',await j.evaluate(()=>!pnLista.querySelector('.pend-mas')&&pnAparte.querySelectorAll('.pend-mas').length===2));C('más adelante',/Más adelante · 1/.test(t)&&!/gas/.test(t));
 await j.click('.pend-mas >> nth=0');t=await T(j);C('al tocarla se ve',/agua.*cartulina/.test(t),t);await j.click('.pend-mas >> nth=0');
 t=await T(a);C('la de Anny',/QUEDÓ PENDIENTE \| Pagar el agua.*Tuyo.*cartulina \| Tuyo.*Jaime se encarga de 2 cosas/i.test(t)&&!/pilas|energía/.test(t),t);
 C('módulos: orden, sin número',(await j.innerText('#pd .subpestanas')).replace(/[^\wáéí ]+/g,' ').trim().replace(/\s+/g,' ')==='Pendientes Gastos Metas');C('Inicio',/Inicio/.test(await j.innerText('#tab-d')));
 // anotar cada mes
 await a.click('#pnMas');C('el cursor queda en el campo',await a.evaluate(()=>document.activeElement.id)==='pnTit');await a.fill('#pnTit','Pagar internet 3 pm');await a.click('#pnSemanal');await a.click('#pnExtra >> text=Cada mes');C('sin día no guarda',await a.isDisabled('#pnExtra .btn-primario'));
 await a.selectOption('#pnMes','31');C('dice el último día',/Queda cada mes, el 31\. Si el mes no lo tiene/.test(await a.innerText('#pnAyuda')));await a.click('#pnExtra .btn-primario');await W(200);
 let id=Object.keys(N(s)).find(k=>N(s)[k].titulo==='Pagar internet');C('quedó en Firebase',id&&N(s)[id].mes===31&&N(s)[id].hora==='15:00'&&!N(s)[id].fecha&&!N(s)[id].dias,N(s)[id]);C('el formulario se cierra',!await a.isVisible('#pnForm')&&await a.isVisible('#pnMas'));C('Jaime lo ve',/internet/.test(await T(j)));
 await a.click('#pnMas');await a.fill('#pnTit','nada');await a.click('#pnForm >> text=Cancelar');C('Cancelar cierra y borra',await a.inputValue('#pnTit')===''&&!await a.isVisible('#pnForm'));
 await a.click('#pnMas');await a.fill('#pnTit','Catequesis');await a.click('#pnSemanal');await a.click('#pnExtra >> text=Jue');await a.click('#pnExtra .btn-primario');await W(200);C('cada semana sigue igual',Object.values(N(s)).some(p=>p.titulo==='Catequesis'&&p.dias==='ju'));
 // me encargo: una vez o siempre
 await fila(a,'Natación').locator('text=Me encargo').click();C('pregunta',await a.isVisible('#encModal')&&/Natación\s+Cada lunes y miércoles/.test(await a.innerText('#encQue')));await a.click('.cfg-modal-close >> visible=true');C('cerrar no escribe',!N(s).g.encargos);
 await fila(a,'Natación').locator('text=Me encargo').click();await a.click('#encModal button:has-text("Solo esta vez")');await W(200);C('solo esta vez',JSON.stringify(N(s).g.encargos)==='{"2026-12-28":"an"}'&&!N(s).g.siempre,N(s).g);
 await fila(j,'Pagar ruta').locator('text=Me encargo').click();await j.click('#encModal .btn-primario');await W(200);C('siempre',N(s).k.siempre==='ja');C('sale de la semana de Anny',!/ruta/.test(await T(a)));
 await fila(j,'Pagar ruta').locator('.pend-info').click();C('soltar dice siempre',await j.innerText('#peSoltar')==='Ya no me encargo siempre');await j.click('#peSoltar');await W(200);C('se suelta',!N(s).k.siempre&&/ruta/.test(await T(a)));
 await fila(j,'Recoger').locator('text=Me encargo').click();await W(200);C('de una fecha no pregunta',!await j.isVisible('#encModal')&&N(s).b.encargos[F+'26']==='ja');
 // marcar, deshacer, saltar
 await fila(j,'Pagar energía').locator('.pend-check').click();await W(200);C('hecho',!!N(s).j.hechos[F+'29']);await j.click('.pend-mas:has-text("Más adelante")');C('vuelve el mes siguiente',/VIERNES 29 DE ENERO \| Pagar energía/i.test(await T(j)),await T(j));
 await fila(j,'Pagar ruta').locator('.pend-info').click();C('este mes no toca',await j.innerText('#peSaltar')==='Este mes no toca');await j.click('#peSaltar');await W(200);C('se salta',N(s).k.saltos[F+'31']===true&&/31 DE ENERO \| Pagar ruta/i.test(await T(j)),await T(j));await j.click('text=Deshacer');await W(200);C('deshacer',!N(s).k.saltos);
 await fila(j,'Pagar energía').locator('.pend-info').click();C('de otro mes lo nombra',await j.innerText('#peSaltar')==='En enero no toca');await j.click('#pendModal .cfg-modal-close');
 // cambiar el día: lo hecho sigue hecho
 await mesA(j,'Pagar energía',30);C('lo hecho pasa al día nuevo',N(s).j.mes===30&&!!N(s).j.hechos[F+'30']&&!N(s).j.hechos[F+'29'],N(s).j);t=(await T(j)).split('Más adelante')[0];C('no lo vuelve a pedir',!/energía/.test(t),t);
 // pasar a cada mes con un día que ya pasó
 await mesA(j,'Comprar pilas',24);C('no nace atrasado',N(s).c.saltos[F+'24']===true&&!/pilas/.test((await T(j)).split('Más adelante')[0]),N(s).c);await mesA(j,'Devolver el libro',20);C('lo atrasado sigue atrasado',!N(s).a.saltos&&/QUEDÓ PENDIENTE \| Devolver el libro/i.test(await T(j)),[N(s).a,await T(j)]);
 // de cada mes a una fecha: siempre pasa a ser de esa fecha
 await fila(j,'Pagar energía').locator('.pend-info').click();await j.click('#peCuando >> text=Mañana');await j.click('#pendModal .btn-primario');await W(200);C('de cada mes a una fecha',N(s).j.fecha===F+'27'&&!N(s).j.mes&&!N(s).j.siempre&&N(s).j.encargos[F+'27']==='ja',N(s).j);
 C('todo lo aceptaron las reglas',s.log.every(l=>l.al),s.log.filter(l=>!l.al));
 // sin conexión, y la cola
 await a.red(false);await fila(a,'Pagar internet').locator('.pend-check').click();C('sin conexión se ve hecho',/Ya está/.test(await T(a)));await a.red(true);await a.waitForFunction(()=>oqSize()===0,null,{timeout:60000});await W(300);C('y sube',!!(N(s)[id].hechos||{})[F+'31']);
 // anchos y toques
 for(const m of['p','g','t']){await a.click('#hoyt-'+m);C('330 '+m,await a.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))}await a.click('#hoyt-p');await a.click('#pnMas');await a.fill('#pnTit','x');await a.click('#pnSemanal');C('330 formulario',await a.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&[...document.querySelectorAll('#pnForm button')].every(x=>x.offsetHeight>=44)));
 C('sin errores',![...j.errs,...a.errs].filter(e=>!/loadDailyPath/.test(e)).length,[j.errs,a.errs]);
 // en qué abre
 s=L.srv(datos(null),R,11010);let p=await L.tel(b,s,'ja',R,{init:SAB});C('hogar sin nada: Gastos',await en_(p)==='g');await p.click('#hoyt-p');C('vacía',/Aquí ves lo que viene en la semana/.test(await T(p)));await p.click('#pnMas');await p.fill('#pnTit','Uno');await p.click('.pend-ya >> text=Hoy');await W(200);const listo=()=>p.waitForFunction(()=>typeof pendEstado!=='undefined'&&pendEstado==='ok');await p.reload();await listo();C('con algo anotado: Pendientes',await en_(p)==='p');
 await fila(p,'Uno').locator('.pend-info').click();await p.click('#peBorrar');await W(300);await p.reload();await listo();C('si se borra todo: Gastos',await en_(p)==='g');
 s=L.srv(datos(),R,11020);p=await L.tel(b,s,'ja',R,{init:SAB});C('celular que no sabe: Gastos, y no salta',await en_(p)==='g');await p.reload();await listo();C('la siguiente: Pendientes',await en_(p)==='p');
 await p.evaluate(()=>{subPendientes()});await p.click('#hoyt-g');await p.fill('#dAmt','45000');await p.waitForFunction(()=>pendEstado==='ok');await W(300);C('no saca de Gastos al llegar los datos',await en_(p)==='g'&&await p.inputValue('#dAmt')==='45000');
 // solo, y semana tranquila
 const solo={};for(const k of['a','b','g','j','k'])solo[k]={...P[k],por:'ja',siempre:undefined};p=await L.tel(b,L.srv(datos(solo,'soltero',false),R,11030),'ja',R,YA);t=await T(p);C('solo: sin encargos',/^Tu semana \| TE QUEDÓ PENDIENTE/i.test(t)&&!/encarg|Tuyo/i.test(t),t);
 p=await L.tel(b,L.srv(datos({z:P.z}),R,11040),'ja',R,YA);C('semana tranquila',/Semana tranquila\. \| No hay nada para ti/.test(await T(p)));
 // el calendario: febrero, lo atrasado una sola vez
 const cal=async(y,m,d,x,P0)=>{const q=await L.tel(b,L.srv(datos({x:{titulo:'Pago',por:'ja',en,...x}}),R,P0),'ja',R,{init:reloj(y,m,d)+"localStorage.setItem('semana_AAAAAA','1')"});if(await q.locator('.pend-mas').count())await q.click('.pend-mas >> nth=0');return T(q)};
 t=await cal(2027,2,23,{mes:31,hechos:{'2027-01-31':{por:'ja',en}}},11050);C('el 31 en febrero es el 28',/DOMINGO 28 \| Pago/i.test(t),t);t=await cal(2027,3,2,{mes:31},11060);C('atrasado del último día de febrero',/Era para el domingo 28 de febrero/i.test(t),t);
 t=await cal(2027,3,15,{mes:10},11070);C('no se acumula',(t.match(/Era para/g)||[]).length===1&&/Era para el miércoles 10/.test(t),t);t=await cal(2027,3,15,{mes:10,en:+new Date(2027,2,12)},11080);C('anotado después del día: no nace atrasado',!/Era para/.test(t)&&/10 DE ABRIL/i.test(t),t);
 t=await cal(2026,12,31,{mes:1},11090);C('cambio de año',/MAÑANA \| Pago/i.test(t),t);
 // reglas viejas: avisa, y lo demás sigue
 s=L.srv(datos(),R,11100);s.rules=JSON.parse(JSON.stringify(s.rules));{const v=s.rules.rules.hogares.$codigoHogar.pendientes.$id;v['.validate']="newData.hasChildren(['titulo','por','en']) && ((newData.hasChild('fecha') && !newData.hasChild('dias')) || (!newData.hasChild('fecha') && newData.hasChild('dias')))";delete v.mes;delete v.siempre;delete v.saltos}
 p=await L.tel(b,s,'ja',R,YA);await p.click('#pnMas');await p.fill('#pnTit','Pagar gas');await p.click('#pnSemanal');await p.click('#pnExtra >> text=Cada mes');await p.selectOption('#pnMes','5');await p.click('#pnExtra .btn-primario');await W(400);C('reglas viejas: avisa',/No se pudo guardar/.test(await T(p)));
 // las reglas solas
 const rg=JSON.parse(fs.readFileSync(R+'/docs/firebase-rules.json')),v=new S(rg,datos());const ps='/hogares/AAAAAA/pendientes',pu=(n,q,x,u='ja')=>C('regla: '+n,v.permite(u,ps,x)===q);const nu={titulo:'X',por:'ja',en:1};
 pu('mes',true,{n:{...nu,mes:10}});for(const m of[0,32,1.5,'10'])pu('mes '+m,false,{n:{...nu,mes:m}});pu('mes y días',false,{n:{...nu,mes:1,dias:'lu'}});pu('mes y fecha',false,{n:{...nu,mes:1,fecha:F+'01'}});pu('ninguno',false,{n:nu});pu('fecha',true,{n:{...nu,fecha:F+'30'}});pu('días',true,{n:{...nu,dias:'lu'}});
 pu('siempre en semanal',true,{'g/siempre':'an'});pu('siempre en una fecha',false,{'b/siempre':'ja'});pu('siempre de un extraño',false,{'g/siempre':'xx'});pu('siempre sin pendiente',false,{'nn/siempre':'ja'});pu('salto',true,{['k/saltos/'+F+'31']:true});pu('salto en semanal',false,{['g/saltos/'+F+'28']:true});pu('salto mal escrito',false,{'k/saltos/hoy':true});pu('un extraño no escribe',false,{n:{...nu,mes:3}},'xx');
 pu('mover el día en una escritura',true,{'j/mes':28,'j/hechos/2026-11-29':null,'j/hechos/2026-11-28':{por:'ja',en:1},['j/saltos/'+F+'28']:true});pu('de semanal a cada mes con salto',true,{'g/mes':24,'g/dias':null,['g/saltos/'+F+'24']:true});pu('a una fecha sin soltar siempre',false,{'j/fecha':F+'30','j/mes':null});pu('a una fecha, soltándolo',true,{'j/fecha':F+'30','j/mes':null,'j/siempre':null});
 console.log(ok,'bien',mal,'mal');process.exit()})().catch(e=>{console.log(ok,mal,e);process.exit(1)});
