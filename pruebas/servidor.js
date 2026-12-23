// pruebas/servidor.js
// Responsabilidad: un Firebase de mentira para probar. Habla el protocolo de Realtime Database por websocket y
// aplica las reglas con targaryen. Un puerto por usuario: así se sabe quién escribe. Guarda todo en memoria.
// Límites: no hay long polling, transacciones ni consultas; solo leer, escuchar, set y update.
const WS=require('ws'),http=require('http'),tg=require('targaryen');
const get=(o,p)=>p.split('/').filter(Boolean).reduce((x,k)=>x==null?null:x[k]===undefined?null:x[k],o);
function limpia(v){if(v&&typeof v==='object'){const o={};for(const k in v){const c=limpia(v[k]);if(c!==null&&c!==undefined)o[k]=c}return Object.keys(o).length?o:null}return v===undefined?null:v}
function set(o,p,v){const ks=p.split('/').filter(Boolean);o=JSON.parse(JSON.stringify(o||{}));let x=o;ks.slice(0,-1).forEach(k=>{if(typeof x[k]!=='object'||!x[k])x[k]={};x=x[k]});if(v===null)delete x[ks[ks.length-1]];else x[ks[ks.length-1]]=v;return limpia(o)||{}}
class S{constructor(rules,data){this.rules=rules;this.data=data;this.cs=new Set();this.log=[];this.down=new Set()}
 permite(uid,path,vals){let d=tg.database(this.rules,this.data).with({auth:uid?{uid}:null});
  const abs={};for(const k in vals)abs[(path+'/'+k).replace(/\/+/g,'/')]=vals[k];
  return d.update('/',Object.fromEntries(Object.entries(abs).map(([k,v])=>[k.replace(/^\//,''),v]))).allowed}
 abre(port,uid){const h=http.createServer((q,r)=>this.web?this.web(q,r,port):r.end('{}'));const w=new WS.Server({server:h});h.listen(port);
  w.on('connection',ws=>{if(this.down.has(uid)){ws.terminate();return}ws.uid=uid;ws.qs=new Map();this.cs.add(ws);ws.on('close',()=>this.cs.delete(ws));
   const env=d=>{const s=JSON.stringify(d);ws.send(s)};ws.env=env;let faltan=0,buf='';
   env({t:'c',d:{t:'h',d:{ts:Date.now(),v:'5',h:'localhost:'+port,s:'s'}}});
   ws.on('message',m=>{m=m.toString();if(faltan){buf+=m;if(--faltan)return;m=buf;buf=''}else if(/^\d+$/.test(m)){if(m==='0')return;faltan=+m;return}
    const x=JSON.parse(m);if(x.t!=='d')return;const{r,a,b}=x.d;const ok=(s,d)=>env({t:'d',d:{r,b:{s,d:d===undefined?{}:d}}});
    if(a==='q'){const p='/'+b.p.replace(/^\//,'');if(!tg.database(this.rules,this.data).with({auth:{uid}}).read(p).allowed)return ok('permission_denied','Permission denied');
      ws.qs.set(p,1);env({t:'d',d:{a:'d',b:{p:p.slice(1),d:get(this.data,p)}}});ok('ok')}
    else if(a==='g')ok('ok',get(this.data,b.p));
    else if(a==='n'){ws.qs.delete('/'+b.p.replace(/^\//,''));ok('ok')}
    else if(a==='p'||a==='m'){const base=a==='p'?b.p.split('/').slice(0,-1).join('/'):b.p,vals=a==='p'?{[b.p.split('/').pop()]:b.d}:b.d;
      let al=this.permite(uid,base,vals);if(!/metricas/.test(b.p))this.log.push({uid,a,p:b.p,d:b.d,al});
      if(!al){ok('permission_denied','Permission denied');return}
      for(const k in vals)this.data=set(this.data,base+'/'+k,limpia(vals[k]));
      for(const c of this.cs)for(const q of c.qs.keys())c.env({t:'d',d:{a:'d',b:{p:q.slice(1),d:get(this.data,q)}}});ok('ok')}
    else ok('ok')})});}
 corta(uid){this.down.add(uid);for(const c of this.cs)if(c.uid===uid)c.terminate()} vuelve(uid){this.down.delete(uid)}}
module.exports={S,get};
