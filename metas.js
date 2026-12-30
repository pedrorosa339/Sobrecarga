// Botón «+», retos, metas y la tarjeta de ánimo de la pantalla Hoy
window.Metas=function(c){
const{S,raw,put,esc,kg,num,today,addDays,wd,SES,DAYS,historias,pesoMax,kilos,medidasDe,cumplido,uid,toast,fd,dowDe,A:app}=c;
const cerrar=()=>document.getElementById('hoja')?.remove();
function hoja(html){cerrar();const d=document.createElement('div');d.id='hoja';d.className='capa';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');
  d.innerHTML=`<button class="x" data-a="qcierra" aria-label="Cerrar">✕</button>${html}`;document.body.append(d);d.querySelector('button')?.focus({preventScroll:true})}

// ---------- añadir cualquier cosa
const ATAJOS=[['comida','<path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/> <path d="M7 2v20"/> <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7"/>','Apuntar comida'],['texto','<path d="M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"/> <path d="m15 5 4 4"/>','Escribir lo que he comido'],['entreno','<path d="M17.596 12.768a2 2 0 1 0 2.829-2.829l-1.768-1.767a2 2 0 0 0 2.828-2.829l-2.828-2.828a2 2 0 0 0-2.829 2.828l-1.767-1.768a2 2 0 1 0-2.829 2.829z"/> <path d="m2.5 21.5 1.4-1.4"/> <path d="m20.1 3.9 1.4-1.4"/> <path d="M5.343 21.485a2 2 0 1 0 2.829-2.828l1.767 1.768a2 2 0 1 0 2.829-2.829l-6.364-6.364a2 2 0 1 0-2.829 2.829l1.768 1.767a2 2 0 0 0-2.828 2.829z"/> <path d="m9.6 14.4 4.8-4.8"/>','Empezar entreno'],['otro','<path d="M16 18h6"/> <path d="M16 2v3"/> <path d="M19 15v6"/> <path d="M21 11.5V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8.3"/> <path d="M3 9h18"/> <path d="M8 2v3"/>','Entreno de otro día'],['rutina','<rect width="8" height="4" x="8" y="2" rx="1" ry="1"/> <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/> <path d="M12 11h4"/> <path d="M12 16h4"/> <path d="M8 11h.01"/> <path d="M8 16h.01"/>','Ejercicio o rutina'],['medidas','<path d="M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z"/> <path d="m14.5 12.5 2-2"/> <path d="m11.5 9.5 2-2"/> <path d="m8.5 6.5 2-2"/> <path d="m17.5 15.5 2-2"/>','Peso y medidas'],['meta','<circle cx="12" cy="12" r="10"/> <circle cx="12" cy="12" r="6"/> <circle cx="12" cy="12" r="2"/>','Nueva meta'],['reto','<path d="M12 3q1 4 4 6.5t3 5.5a1 1 0 0 1-14 0 5 5 0 0 1 1-3 1 1 0 0 0 5 0c0-2-1.5-3-1.5-5q0-2 2.5-4"/>','Nuevo reto']];
const menu=()=>hoja(`<h2 class="grande">¿Qué añades?</h2><div class="atajos">${ATAJOS.map(([k,i,t])=>`<button data-a="qir" data-v="${k}"><svg viewBox="0 0 24 24" aria-hidden="true">${i}</svg>${t}</button>`).join('')}</div>`);
function ir(v){if(v==='meta')return nuevaMeta();if(v==='reto')return nuevoReto();cerrar();S.check=false;S.act=S.form=S.f=null;scrollTo(0,0);
  if(v==='comida'||v==='texto'){S.tab='com';app[v==='texto'?'cgotexto':'cgoadd']()}
  else if(v==='entreno'){S.tab='hoy';S.date=S.day=null;app.start()}
  else if(v==='otro'){S.tab='cal'}
  else if(v==='rutina'){S.tab='rut'}
  else{S.tab='prog';S.ps='body'}}

// ---------- retos: se cuentan solos con lo que ya apuntas
const dias=(a,b)=>{const L=[];for(let d=a;d<=b;d=addDays(d,1))L.push(d);return L};
const entrenos=(a,b)=>new Set(SES().filter(s=>s.date>=a&&s.date<=b).map(s=>s.date)).size;
const RETOS={
  semana:{t:'Tres en siete',s:'3 entrenos en 7 días',dur:7,obj:3,u:'entrenos',v:entrenos},
  mes:{t:'Mes de hierro',s:'12 entrenos en 30 días',dur:30,obj:12,u:'entrenos',v:entrenos},
  toneladas:{t:'20 toneladas',s:'Mueve 20 toneladas en 7 días',dur:7,obj:20,u:'toneladas',v:(a,b)=>Math.floor(SES().filter(s=>s.date>=a&&s.date<=b).flatMap(s=>Object.values(s.e||{}).map(kilos)).reduce((x,y)=>x+y,0)/100)/10},
  comida:{t:'Come como toca',s:'Cumple calorías y proteína 5 de 7 días',dur:7,obj:5,u:'días',v:(a,b)=>dias(a,b).filter(d=>cumplido(d)===true).length},
  sueno:{t:'A dormir',s:'7 horas o más, 5 noches de 7',dur:7,obj:5,u:'noches',v:(a,b)=>dias(a,b).filter(d=>raw.state['salud-'+d]?.sueno>=7).length}};
const retos=()=>Object.entries(raw.state).filter(([k,v])=>k.startsWith('reto-')&&RETOS[v.tipo]).map(([k,v])=>{const R=RETOS[v.tipo],fin=addDays(v.desde,R.dur-1),t=today(),n=R.v(v.desde,fin<t?fin:t),hecho=n>=R.obj;
  return{id:k,R,n,hecho,quedan:Math.round((new Date(fin)-new Date(t))/864e5)+1,desde:v.desde}}).sort((a,b)=>b.desde<a.desde?-1:1);
const nuevoReto=()=>hoja(`<h2 class="grande">Elige un reto</h2><div class="opciones">${Object.entries(RETOS).map(([k,R])=>`<button data-a="qreto" data-v="${k}"><b>${R.t}</b><small>${R.s}</small></button>`).join('')}</div>`);

// ---------- metas: un número al que llegar, desde donde estás hoy
const ultimaMedida=k=>medidasDe().map(([,x])=>x[k]).filter(Boolean).at(-1);
const ejercicios=()=>historias().filter(x=>x.kind!=='corporal'&&x.L.some(q=>q.w>0));
const actualDe=m=>m.tipo==='ej'?Math.max(0,...(historias().find(x=>x.name===m.ej)?.L.map(q=>q.w)||[])):ultimaMedida(m.tipo==='peso'?'w':'waist');
const metas=()=>Object.entries(raw.state).filter(([k])=>k.startsWith('objetivo-')).map(([id,m])=>{const a=actualDe(m),tramo=m.obj-m.ini,p=a==null?0:!tramo?+(a===m.obj):Math.max(0,Math.min(1,(a-m.ini)/tramo));
  return{id,m,a,p,nombre:m.tipo==='ej'?m.ej:m.tipo==='peso'?'Peso corporal':'Cintura',u:m.tipo==='cintura'?'cm':'kg'}});
function nuevaMeta(){const E=ejercicios();hoja(`<h2 class="grande">Tu meta</h2><div class="texto">
  <label for="m-tipo">Qué quieres mejorar</label><select id="m-tipo">${E.length?'<option value="ej">El peso de un ejercicio</option>':''}<option value="peso">Mi peso corporal</option><option value="cintura">Mi cintura</option></select>
  ${E.length?`<label for="m-ej">Ejercicio (si es de peso)</label><select id="m-ej">${E.map(x=>`<option>${esc(x.name)}</option>`).join('')}</select>`:''}
  <label for="m-obj">Quiero llegar a (kg o cm)</label><input id="m-obj" inputmode="decimal">
  <label for="m-ini">Ahora estoy en (solo si no lo has apuntado)</label><input id="m-ini" inputmode="decimal"></div>
  <p id="m-err" role="alert"></p><button class="sig" data-a="qmeta">Guardar meta</button>`)}
function guardaMeta(){const $=i=>document.getElementById(i),m={tipo:$('m-tipo').value,obj:num($('m-obj').value.replace(',','.'))};if(m.tipo==='ej')m.ej=$('m-ej').value;
  if(!(m.obj>0&&m.obj<1000))return $('m-err').textContent='Escribe a cuánto quieres llegar.';
  const ini=actualDe(m)||num($('m-ini').value.replace(',','.'));if(!(ini>0))return $('m-err').textContent='Escribe en cuánto estás ahora.';
  if(!actualDe(m)){const d=today();put('body',d,{...raw.body[d],[m.tipo==='peso'?'w':'waist']:ini})}
  put('state','objetivo-'+uid(),{...m,ini,desde:today()});cerrar();S.tab='prog';S.ps='retos';toast('Meta guardada')}

// ---------- lo que se pinta
const barra=p=>`<div class="bar"><i style="width:${Math.round(p*100)}%"></i></div>`;
const semana=()=>{const t=today(),lu=addDays(t,-wd(t)),D=DAYS().filter(d=>!d.off&&!d.extra),obj=new Set(D.map(dowDe).filter(x=>x>=0&&x!=null)).size||Math.min(5,D.length)||3;return{n:entrenos(lu,t),obj}};
function frase(W,R){const casi=R.find(r=>!r.hecho&&r.quedan>0&&r.R.obj-r.n<=1&&r.R.u!=='toneladas');
  if(W.n>=W.obj)return'Semana completa. Lo que hagas ahora es propina.';
  if(casi)return`Te falta muy poco para «${casi.R.t}».`;
  if(W.obj-W.n===1)return'Un entreno más y cierras la semana.';
  return W.n?`Ya llevas ${W.n}. Sigue así.`:'El primero de la semana es el que más cuesta.'}
const filaReto=r=>`<div class="obj"><div class="row sp"><b>${r.R.t}</b><span>${r.hecho?'✓ Conseguido':r.quedan<=0?'Terminado':`${kg(r.n)} de ${r.R.obj} ${r.R.u}`}</span></div>${barra(Math.min(1,r.n/r.R.obj))}</div>`;
const filaMeta=x=>`<div class="obj"><div class="row sp"><b>${esc(x.nombre)}</b><span>${x.p>=1?'✓ Conseguida':`${x.a==null?'—':kg(x.a)} → ${kg(x.m.obj)} ${x.u}`}</span></div>${barra(x.p)}${x.p<1&&x.m.tipo==='ej'?`<p class="dim" style="margin:6px 0 0">${fecha(x)}</p>`:''}</div>`;
// fecha estimada de una meta de carga: la tendencia de tus últimos pesos en ese ejercicio
function fecha(x){const L=(historias().find(h=>h.name===x.m.ej)?.L||[]).filter(q=>q.w>0).slice(-10),dia=d=>(new Date(d+'T12:00')-new Date(L[0].date+'T12:00'))/864e5;
  if(L.length<4||dia(L.at(-1).date)<21)return'Con 4 sesiones en 3 semanas te daré una fecha estimada.';
  const n=L.length,mx=L.reduce((a,q)=>a+dia(q.date),0)/n,my=L.reduce((a,q)=>a+q.w,0)/n,num_=L.reduce((a,q)=>a+(dia(q.date)-mx)*(q.w-my),0),den=L.reduce((a,q)=>a+(dia(q.date)-mx)**2,0),m=den?num_/den:0;
  const d=m>0?Math.ceil((x.m.obj-x.a)/m):0;
  if(x.m.obj<x.a||m<=.005)return'Sin subidas en las últimas sesiones: todavía no hay fecha.';
  if(d>365)return'A este ritmo, más de un año.';
  return`A este ritmo, hacia ${new Date(Date.now()+d*864e5).toLocaleDateString('es-ES',{day:'numeric',month:'long',year:'numeric'})}. Es una estimación.`}
function tarjeta(){const W=semana(),R=retos().filter(r=>r.quedan>0),M=metas().filter(x=>x.p<1);
  return`<div class="card animo"><b>Tu semana</b><p>${frase(W,R)}</p>${R.slice(0,2).map(filaReto).join('')}${M.slice(0,2).map(filaMeta).join('')}
  <button class="link" data-a="qver">${R.length||M.length?'Ver retos y metas':'Ponte un reto o una meta'}</button></div>`}
function vista(){const R=retos(),M=metas(),quita=id=>`<button class="link quita" data-a="qquita" data-v="${id}">${S.del===id?'¿Seguro?':'Quitar'}</button>`;
  return`<h2>Retos</h2>${R.length?'':'<p class="dim">Elige uno y se cuenta solo con lo que apuntas.</p>'}${R.map(r=>`<div class="card">${filaReto(r)}<div class="row sp"><span class="dim">${r.R.s}. ${r.quedan>0?`Quedan ${r.quedan} ${r.quedan===1?'día':'días'}`:'Empezó el '+fd(r.desde)}.</span>${quita(r.id)}</div></div>`).join('')}<button class="go" data-a="qir" data-v="reto">Nuevo reto</button>
  <h2>Metas</h2>${M.length?'':'<p class="dim">Un peso en un ejercicio, tu peso corporal o tu cintura.</p>'}${M.map(x=>`<div class="card">${filaMeta(x)}<div class="row sp"><span class="dim">Desde ${kg(x.m.ini)} ${x.u}, el ${fd(x.m.desde)}</span>${quita(x.id)}</div></div>`).join('')}<button class="go" data-a="qir" data-v="meta">Nueva meta</button>`}
const A={qmenu:menu,qcierra:cerrar,qir:ir,qmeta:guardaMeta,
  qreto(v){put('state','reto-'+uid(),{tipo:v,desde:today()});cerrar();S.tab='prog';S.ps='retos';scrollTo(0,0);toast('Reto en marcha')},
  qver(){S.tab='prog';S.ps='retos';scrollTo(0,0)},
  qquita(v){if(S.del!==v)return S.del=v;S.del=null;put('state',v,null)}};
return{A,tarjeta,vista,semana}};
