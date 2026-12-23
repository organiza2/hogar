// pruebas/telefono.js
// Responsabilidad: abrir la app en un teléfono simulado (Chrome), con el SDK real y conectada a servidor.js.
// datos(): hogar de ejemplo · srv(): servidor con las reglas del repo · tel(): un teléfono de 'ja' (Jaime) o 'an' (Anny)
// Las ayudas de la primera vez salen solo con { ayudas: true }: taparían lo que tocan las demás pruebas
// p.red(false) corta la conexión de ese teléfono; p.red(true) la devuelve.
const {chromium}=require('playwright');const fs=require('fs'),path=require('path');const {S,get}=require('./servidor');
const SDK=path.dirname(require.resolve('firebase/package.json'));
const T={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.json':'application/json'};
exports.get=get;
exports.datos=(tipo='familia',dos=true)=>{const C=(name,l)=>({name,items:l.map(([label,budget])=>({label,budget,value:0,fixed:true}))});
 const d=new Date(),y=d.getFullYear(),m=d.getMonth();
 return {usuarios:{ja:{codigoHogar:'AAAAAA'},an:{codigoHogar:'AAAAAA'}},hogares:{AAAAAA:{meta:{nombre:'Prueba',tipoHogar:tipo,creadoPor:'ja',reto:'ahorro',configuradoPor:{uid:'ja',nombre:'Jaime'}},
 miembros:{ja:{nombre:'Jaime',rol:'propietario',vistoBanner:true},...(dos?{an:{nombre:'ANNY',rol:'miembro'}}:{})},perfil:{x:true},
 pl:{[y]:{[m]:{income:[{label:'Salario',value:5e6,fixed:true,duenio:'ja'}],categories:[C('Vivienda',[['Arriendo / Hipoteca',1500000]]),C('Alimentación',[['Aseo y Víveres',900000]]),C('Ahorro',[['Ahorro Programado',600000],['Fondo Emergencia',0]])]}}},
 daily:{[y]:{[String(m+1).padStart(2,'0')]:{[String(d.getDate()).padStart(2,'0')]:{g1:{amount:50000,category:'🧺 Alimentación',item:'Aseo y Víveres',note:'',who:'Jaime',ts:d.toISOString()}}}}}}}}};
exports.srv=(data,root,p0)=>{const s=new S(JSON.parse(fs.readFileSync(root+'/docs/firebase-rules.json')),data);s.web=(q,r,port)=>{let f=path.join(root,decodeURIComponent(new URL(q.url,'http://x').pathname));if(!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.statusCode=404;return r.end()}
 let body=fs.readFileSync(f);if(f.endsWith('js/config.js'))body=body.toString().replace(/databaseURL: "[^"]*"/,`databaseURL: "http://localhost:${port}?ns=demo"`)+"\ndb.INTERNAL.forceWebSockets();";r.setHeader('content-type',T[path.extname(f)]||'text/plain');r.end(body)};s.abre(p0,'ja');s.abre(p0+1,'an');s.p0=p0;return s};
exports.browser=()=>chromium.launch();
exports.tel=async(b,s,uid,root,{w=390,h=844,init,ayudas}={})=>{const c=await b.newContext({viewport:{width:w,height:h},serviceWorkers:'block',timezoneId:'America/Bogota',locale:'es-CO',hasTouch:true});
 const port=s.p0+(uid==='an'?1:0),nm=uid==='an'?'Anny':'Jaime';if(!ayudas)await c.addInitScript(u=>{try{localStorage.setItem('ayudas_AAAAAA_'+u,JSON.stringify(Object.fromEntries(['g','p','t','m','sem','ten','hor','who','c'].map(k=>[k,1]))))}catch(e){}},uid);if(init)await c.addInitScript(init);
 await c.route('https://www.gstatic.com/**',r=>{const n=path.basename(r.request().url());
  if(n.includes('auth'))return r.fulfill({contentType:'text/javascript',body:`(()=>{const u={uid:'${uid}',displayName:'${nm}',email:'x@x'};const a={currentUser:u,onAuthStateChanged:f=>{setTimeout(()=>f(u),0);return()=>{}},signOut:async()=>{},setPersistence:async()=>{},getRedirectResult:async()=>({})};firebase.auth=()=>a;firebase.auth.GoogleAuthProvider=function(){};firebase.auth.Auth={Persistence:{LOCAL:1}}})()`});
  r.fulfill({contentType:'text/javascript',body:fs.readFileSync(path.join(SDK,n))})});
 await c.route('https://fonts.g**',r=>r.abort());
 const p=await c.newPage();p.errs=[];p.on('response',r=>{if(r.status()===404&&!/favicon/.test(r.url()))p.errs.push('404 '+r.url())});p.on('pageerror',e=>p.errs.push(e.message));p.on('console',m=>{if(m.type()==='error'&&!/ERR_|WebSocket|404/.test(m.text()))p.errs.push('c:'+m.text())});
 await p.goto(`http://localhost:${port}/index.html`);await p.waitForFunction(()=>typeof D!=='undefined'&&D.income&&typeof pendEstado!=='undefined'&&pendEstado==='ok',null,{timeout:15000});await p.waitForTimeout(300);
 p.red=async on=>{if(!on){s.corta(uid);await c.setOffline(true)}else{s.vuelve(uid);await c.setOffline(false)}await p.waitForTimeout(200)};
 p.ctx=c;return p};
