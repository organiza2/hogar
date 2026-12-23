// pruebas/linea-metas.js
// La línea de metas y deudas en Cómo vamos (DA-52)
const L=require('./telefono');const R=require('path').join(__dirname,'..');let ok=0,mal=0;const C=(n,v,x)=>{if(v)ok++;else{mal++;console.log('✗',n,x===undefined?'':JSON.stringify(x).slice(0,600))}};const W=ms=>new Promise(r=>setTimeout(r,ms));
const y=new Date().getFullYear()+1,A=(nombre,monto,ya,mas={})=>({nombre,monto,ya,para:y+'-12',por:'ja',en:1,...mas}),D=(nombre,monto,mas={})=>({nombre,monto,tipo:'deuda',clase:'tarjeta',para:y+'-12',por:'ja',en:1,...mas});
const T=async p=>{await W(300);return await p.isVisible('#rMetas')?(await p.evaluate(()=>[...document.querySelectorAll('#rMetasTxt .meta-parte')].map(e=>e.textContent.replace(/\u00a0/g,' ')))).join(' | '):''};
(async()=>{const b=await L.browser(),s=L.srv(L.datos(),R,9700),a=await L.tel(b,s,'an',R,{w:330,h:600}),j=await L.tel(b,s,'ja',R);const pon=(id,m)=>j.evaluate(([i,m])=>db.ref(metasKey()+'/'+i).set(m),[id,m]);
 await a.click('#tab-m');C('sin metas no sale',await T(a)==='');
 await pon('m1',A('Paseo <b>x</b>',3.5e6,1.6e6));let t=await T(a);C('una meta, y se ve sin salir de la pantalla',t==='Paseo <b>x</b>: llevan 45 %',t);
 await pon('d1',D('Visa',6e6));t=await T(a);C('una deuda va con su nombre',t==='Paseo <b>x</b>: llevan 45 % | Visa: deben $6.000.000',t);
 await pon('d2',D('Otra',2e6,{duenio:'an',saldos:{s:{debe:25e5,fecha:'2026-12-01',por:'an'}}}));await pon('m2',A('Colchón',1e6,4e5,{imprevistos:true}));t=await T(a);C('varias se suman, con lo que dijo el banco',t==='2 metas: llevan $2.000.000 de $4.500.000 | Deudas: deben $8.500.000',t);
 C('desborde y 44 px a 330',await a.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&rMetas.offsetHeight>=44&&rMetas.scrollWidth<=rMetas.clientWidth));
 C('queda entre el reto y Semáforo',await a.evaluate(()=>rMetas.previousElementSibling.id==='rReto'&&/Semáforo/.test(rMetas.nextElementSibling.textContent)));
 await a.evaluate(()=>chM(-1));C('en otro mes no sale',await T(a)==='');await a.evaluate(()=>chM(1));C('al volver, sí',await T(a)!=='');
 await j.evaluate(()=>db.ref(metasKey()).update({'m1/cumplida':1,'m2':null,'d1/cumplida':1}));t=await T(a);C('lo cumplido no cuenta',t==='Otra: deben $2.500.000',t);
 await a.click('#rMetas');C('abre Metas',await a.isVisible('#hoy-t')&&!await a.isVisible('#pm'));await a.click('#tab-m');C('al volver a Cómo vamos sigue',await T(a)!=='');
 await j.click('#hoyt-t');await j.locator('#hoy-t [data-meta="d2"] >> text=Anotar pago').click();await j.fill('#mePlata','500000');await j.click('#metaModal .btn-primario');t=await T(a);C('baja con un pago del otro celular',t==='Otra: deben $2.000.000',t);
 const d=L.datos('soltero',false);d.hogares.AAAAAA.metas={m:A('Moto',1e6,5e5),d:D('Visa',1e6)};const s2=L.srv(d,R,9710),o=await L.tel(b,s2,'ja',R);await o.click('#tab-m');t=await T(o);C('solo: de tú',t==='Moto: llevas 50 % | Visa: debes $1.000.000',t);
 const e=[...a.errs,...j.errs,...o.errs];C('sin errores',!e.length,e);console.log(ok,'bien',mal,'mal');process.exit()})().catch(e=>{console.log(ok,mal,e);process.exit(1)});
