// Celebración de récords, músculos en vivo, resumen del mes, bienvenida y animaciones de los ejercicios
window.Extras=function(c){
const{S,raw,put,esc,kg,num,today,addDays,SES,EXS,hist,pesoMax,historias,musculos,MUS,silueta,calientes,cuerpos,draft,sid,guardado,actual,toast,render,sum,uid,LS,compartir,TPL,sinTildes,ponObjetivo,horas,recordar}=c;
const $=id=>document.getElementById(id);
const C=['#ff4a3d','#3d6bff','#ffc23d','#2fbf71','#fff'];
const capa=(id,html)=>{cerrar(id);const d=document.createElement('div');d.id=id;d.className='capa';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.innerHTML=html;document.body.append(d);d.querySelector('button')?.focus({preventScroll:true});return d};
const cerrar=id=>document.getElementById(id)?.remove();

// ---------- récord: se llama al marcar una serie
function record(ex,k){const d=draft(ex),w=num(d.ws[k]);if(!d.done[k]||!w||!(d.reps[k]>0))return;const h=hist(ex.id,S.date||today());if(!h.length)return;
  const max=Math.max(...h.map(pesoMax)),key=sid()+'|'+ex.id,V=LS.get('sp-pr')||{};if(!(w>max)||V[key]>=w)return;V[key]=w;LS.set('sp-pr',Object.fromEntries(Object.entries(V).slice(-60)));
  const confeti=Array.from({length:36},(_,i)=>`<i style="left:${(i*37)%100}%;background:${C[i%5]};animation-delay:${(i%9)*.09}s;animation-duration:${1.8+(i%5)*.25}s"></i>`).join('');
  const discos=[[20,150,'#3d6bff'],[14,120,'#2fbf71'],[11,92,'#fff'],[8,64,'#ff4a3d']];let x=96,g='<rect x="0" y="77" width="320" height="7" rx="3" fill="#8a97bd"/>';
  discos.forEach(([a,h,col],i)=>{for(const px of[x-a,320-x])g+=`<rect class="cae" style="animation-delay:${.15+i*.22}s" x="${px}" y="${80-h/2}" width="${a}" height="${h}" rx="5" fill="${col}"/>`;x-=a+3});
  capa('record',`<div class="confeti" aria-hidden="true">${confeti}</div><p class="sello">Nuevo récord</p><div class="salto">+${kg(w-max)}<small> kg</small></div><h2>${esc(ex.name)}</h2><p>${kg(w)} kg × ${d.reps[k]}. Tu máximo era ${kg(max)} kg.</p><svg viewBox="0 0 320 160" aria-hidden="true">${g}</svg><button class="go" data-a="xcierra" data-v="record">Seguir</button>`);
  navigator.vibrate?.([80,60,200])}

// ---------- músculos encendidos según las series hechas hoy
function vivo(L){const plan={},hecho={};for(const e0 of L){const e=actual(e0.id),d=S.draft[sid()+'|'+e.id],s=guardado(e0.id),total=s?Math.max(s.reps.length,1):(d?.reps.length||e.sets),n=s?s.reps.length:(d?.done.filter(Boolean).length||0);
    for(const[k,v]of Object.entries(musculos(e.name))){plan[k]=(plan[k]||0)+total*v;hecho[k]=(hecho[k]||0)+n*v}}
  const h={};for(const k in plan)h[k]=Math.min(1,hecho[k]/plan[k]);const p=sum(Object.values(plan));return{h,pct:p?Math.round(sum(Object.values(hecho))/p*100):0}}
function encendido(L){const{h,pct}=vivo(L);if(!pct)return'';return`<div class="vivo"><div class="cuerpos">${silueta('d',h,true)}${silueta('e',h,true)}</div><p><b>${pct} %</b> del entreno encendido</p></div>`}

// ---------- el mes en historias
function mesDe(){const t=today(),este=t.slice(0,7),antes=addDays(este+'-01',-1).slice(0,7),hay=m=>SES().some(s=>s.date.startsWith(m));
  return +t.slice(8)<=7&&hay(antes)?antes:hay(este)?este:hay(antes)?antes:null}
function datosMes(m){const A=SES().filter(s=>s.date.startsWith(m)),E=A.flatMap(s=>Object.values(s.e||{})),vol=sum(E.map(e=>e.ws?sum(e.ws.map((w,i)=>w*e.reps[i])):(e.w||0)*sum(e.reps))),
  V={};for(const e of E)for(const[k,v]of Object.entries(musculos(e.name)))V[k]=(V[k]||0)+v*e.reps.length;
  const orden=Object.entries(V).sort((a,b)=>b[1]-a[1]),max=orden[0]?.[1]||1;
  let top=null;for(const x of historias()){if(x.kind==='corporal')continue;const en=x.L.filter(q=>q.date.startsWith(m)),ant=x.L.filter(q=>q.date<m);if(!en.length||!ant.length)continue;
    const a=Math.max(...ant.map(q=>q.w)),b=Math.max(...en.map(q=>q.w));if(b>a&&(!top||b/a>top.b/top.a))top={name:x.name,a,b}}
  const nombre=new Date(m+'-15T12:00').toLocaleDateString('es-ES',{month:'long'});
  return{nombre:nombre[0].toUpperCase()+nombre.slice(1),dias:new Set(A.map(s=>s.date)).size,vol,series:sum(E.map(e=>e.reps.length)),top,estrella:orden[0],hot:Object.fromEntries(orden.map(([k,v])=>[k,v>max*.6?1:v>max*.25?.5:0]))}}
let H=null;
const nf=n=>new Intl.NumberFormat('es-ES').format(Math.round(n));
function historia(){const{d,i}=H,P=[
  `<p>${d.nombre}</p><div class="salto">${d.dias}</div><h2>${d.dias===1?'día entrenado':'días entrenados'}</h2>`,
  `<p>Has movido</p><div class="salto">${d.vol>=1000?kg(Math.round(d.vol/100)/10):nf(d.vol)}<small> ${d.vol>=1000?'t':'kg'}</small></div><h2>en ${d.series} series</h2>`,
  d.estrella?`<p>Tu músculo estrella</p><h2 class="grande">${MUS[d.estrella[0]]}</h2>${cuerpos(d.hot)}<p>${kg(d.estrella[1])} series este mes</p>`:null,
  d.top?`<p>Tu mayor salto</p><div class="salto">+${kg(d.top.b-d.top.a)}<small> kg</small></div><h2>${esc(d.top.name)}</h2><p>De ${kg(d.top.a)} a ${kg(d.top.b)} kg</p>`:null,
  `<p>${d.nombre}, en una imagen</p><h2 class="grande">${d.dias} entrenos</h2>${cuerpos(d.hot)}<p>${nf(d.vol)} kg movidos · ${d.series} series</p><button class="go" data-a="xshare">Compartir</button>`].filter(Boolean);
  H.n=P.length;capa('historias',`<div class="tramos">${P.map((_,k)=>`<i class="${k<=i?'on':''}"></i>`).join('')}</div><button class="x" data-a="xcierra" data-v="historias" aria-label="Cerrar">✕</button><div class="slide">${P[i]}</div>${i<P.length-1?'<button class="sig" data-a="xsig">Siguiente</button>':''}${i?'<button class="ant" data-a="xant">Atrás</button>':''}`)}
function abrirMes(){const m=mesDe();if(!m)return toast('Aún no hay entrenos que resumir.');H={d:datosMes(m),i:0};historia()}
const botonMes=()=>mesDe()?`<button class="mesbtn" data-a="xmes"><b>Tu mes en historias</b><span>Para ver y compartir</span></button>`:'';

// ---------- bienvenida: objetivo, peso, días y minutos; deja entreno, comida y avisos listos
const Q=[['obj','¿Qué buscas?',[['Volumen','Ganar músculo'],['Déficit','Perder grasa'],['Recomposición','Las dos cosas a la vez'],['Mantenimiento','Mantenerme en forma']]],
  ['peso','¿Cuánto pesas?'],
  ['dias','¿Cuántos días a la semana?',[['2','2 días'],['3','3 días'],['4','4 días'],['5','5 días'],['6','6 días']]],
  ['min','¿Cuánto dura cada entreno?',[['30','30 minutos'],['45','45 minutos'],['60','1 hora'],['75','1 hora y cuarto']]],
  ['nivel','¿Cuánto llevas entrenando?',[['nuevo','Estoy empezando'],['medio','Más de 6 meses'],['alto','Varios años']]]];
const DIAS={2:[0,3],3:[0,2,4],4:[0,1,3,4],5:[0,1,2,3,4],6:[0,1,2,3,4,5]},
  // punto de partida por kilo de peso: [kcal, proteína]. Estimación, se corrige con la báscula
  COMER={'Volumen':[36,1.8],'Déficit':[25,2],'Recomposición':[30,2],'Mantenimiento':[32,1.6]};
let W=null;
const comida=()=>{const[k,p]=COMER[W.obj],w=W.peso;return{kcal:Math.round(w*k/50)*50,p:Math.round(w*p/5)*5}};
// 5 días: torso y pierna más uno de cuerpo entero. 6 días: empuje, tirón y pierna dos veces
function plantilla(n){if(n<=4)return TPL[n===2?0:n===3?2:1][2];
  if(n===5){const T=TPL[1][2];return[T[0],T[1],['Cuerpo entero',...TPL[0][2][0].slice(1)],T[2],T[3]]}
  return[1,2].flatMap(k=>TPL[2][2].map(([x,...L])=>[`${x} ${k}`,...L]))}
function plan(){return plantilla(+W.dias).map(([n,...L])=>[n,...L.map(e=>{const x={...e};if(W.nivel==='nuevo')x.sets=2;if(W.nivel==='alto')x.sets=e.sets+1;return x})])}
function paso(){const i=W.i,tramos=`<div class="tramos">${Q.map((_,n)=>`<i class="${n<i?'on':''}"></i>`).join('')}</div>`;let m,atras=i>0&&i<=Q.length+1;
  if(i===0)m=`<div class="slide"><img class="marca" src="icon-180.png" alt=""><h2 class="grande">Cada semana,<br>un poco más.</h2><p>En un minuto tienes tu entreno y tu comida listos.</p></div><button class="go" data-a="xpaso" data-v="">Empezar</button>${W.previa?'':'<label class="file">Tengo una copia: cargarla<input type="file" id="imp" accept=".json,application/json"></label>'}`;
  else if(i<=Q.length){const[k,t,O]=Q[i-1];m=`${tramos}<h2 class="grande">${t}</h2>${O?`<div class="opciones${O.length>4?' cortas':''}">${O.map(([v,x])=>`<button data-a="xpaso" data-v="${k}:${v}">${x}</button>`).join('')}</div>`
    :`<label for="b-peso">Peso en kilos</label><input id="b-peso" class="peso" inputmode="decimal" autocomplete="off" value="${W.peso?kg(W.peso):''}">${W.err?`<p class="bad" role="alert">${W.err}</p>`:''}<p class="dim">Con él calculo lo que comer. Se queda en tu móvil.</p><button class="go" data-a="xpeso">Seguir</button>`}`}
  else if(i===Q.length+1){const P=plan(),N=P.map(d=>d[0]),c=comida();
    m=`<div class="slide"><h2 class="grande">Tu plan</h2><div class="nums"><div><b>${W.dias}</b><span>días de ${W.min} min</span></div><div><b>${c.kcal}</b><span>kcal al día</span></div><div><b>${c.p} g</b><span>proteína</span></div></div>
    ${cuerpos(calientes(P.flatMap(d=>d.slice(1).map(e=>e.name))))}<div class="chips">${N.map(n=>`<span class="ficha">${esc(n)}</span>`).join('')}</div><p class="dim">Las calorías son una estimación de partida con tu peso. Pésate cada semana y te diré si subirlas o bajarlas.</p></div><button class="go" data-a="xcrea">${W.previa?'Seguir viendo':'Usar este plan'}</button>${W.previa?'<p class="dim">Es una muestra: no cambia nada tuyo.</p>':''}`}
  else{atras=false;const x=horas();m=`<div class="slide"><h2 class="grande">¿Te aviso?</h2><p>El iPhone te avisará los días de entreno, antes de dormir y el domingo con el resumen de tu semana.</p><label for="b-ent">Entreno a las</label><input id="b-ent" type="time" data-hora="entreno" value="${x.entreno}"><label for="b-dor">Me acuesto a las</label><input id="b-dor" type="time" data-hora="dormir" value="${x.dormir}"></div><button class="go" data-a="xavisos">Añadir al calendario</button><button class="link" data-a="xfin">Ahora no</button>`}
  capa('bienvenida',`${atras||(W.previa&&!i)?`<button class="x" data-a="${i?'xvuelve':'xcierra'}" data-v="bienvenida" aria-label="${i?'Atrás':'Cerrar'}">${i?'‹':'✕'}</button>`:''}${m}`)}
function bienvenida(previa){W={i:0,previa};paso()}
function crea(){const c=comida(),dias=+W.dias;
  plan().forEach(([n,...L],i)=>{const d=uid();L.forEach((e,j)=>put('ex',uid(),{...e,day:d,order:j}));put('days',d,{name:n,order:i,dow:DIAS[dias][i]})});
  ponObjetivo(W.obj,dias,+W.min);
  put('body',today(),{...raw.body[today()],w:W.peso});
  put('state','nutri',{kcal:c.kcal,p:c.p,adj:today()});
  S.tab='hoy';S.day=null}

// ---------- animaciones: un muñeco que hace el movimiento (dibujo propio)
// puntos: cabeza, hombro, codo, mano, cadera, rodilla, pie (y r2,p2 para la otra pierna)
const P=(s)=>s.split(' ').map(x=>x.split(',').map(Number));
const banco=(x,y,w)=>`<rect x="${x}" y="${y}" width="${w}" height="8" rx="4" fill="#5a6890"/><path d="M${x+14} ${y+8}V190M${x+w-14} ${y+8}V190" stroke="#5a6890" stroke-width="5"/>`;
const M={
 banca:{a:'46,138 70,148 92,166 96,120 130,150 166,128 170,184',b:'46,138 70,148 70,118 72,88 130,150 166,128 170,184',w:'barra',fondo:banco(40,158,104)},
 inclinado:{a:'62,82 78,104 108,118 100,78 118,156 160,142 166,188',b:'62,82 78,104 90,74 100,44 118,156 160,142 166,188',w:'barra',fondo:'<path d="M64 98L112 164H146" fill="none" stroke="#5a6890" stroke-width="10" stroke-linecap="round"/><path d="M122 168V190" stroke="#5a6890" stroke-width="5"/>'},
 militar:{a:'100,38 100,66 122,92 114,62 100,118 102,152 100,190',b:'92,38 100,64 102,34 102,4 100,118 102,152 100,190',w:'barra'},
 aperturas:{a:'100,42 100,70 130,86 156,72 100,124 108,158 104,190',b:'100,42 100,70 112,102 142,90 100,124 108,158 104,190',w:'manc',fondo:'<path d="M80 60V132" stroke="#5a6890" stroke-width="8" stroke-linecap="round"/>'},
 fondos:{a:'100,40 100,66 98,96 108,124 96,116 116,146 92,168',b:'112,70 106,94 76,108 108,124 94,142 114,170 88,188',fondo:'<path d="M94 126H150M140 126V190" stroke="#5a6890" stroke-width="6" stroke-linecap="round"/>'},
 jalon:{a:'96,66 98,94 112,62 122,28 104,144 138,146 138,188',b:'90,68 94,96 76,118 108,92 104,144 138,146 138,188',w:'cable:124,0',fondo:banco(84,150,44)},
 remo:{a:'84,70 90,96 122,102 154,104 92,152 130,130 162,164',b:'80,68 84,94 62,116 98,112 92,152 130,130 162,164',w:'cable:192,112',fondo:banco(70,158,48)+'<path d="M168 150V178" stroke="#5a6890" stroke-width="8"/>'},
 remo1:{a:'118,58 108,80 122,110 142,132 76,118 90,154 74,190',b:'114,56 104,78 78,92 100,108 76,118 90,154 74,190',w:'cable:190,160'},
 curl:{a:'100,40 100,68 102,100 112,130 100,122 102,156 100,190',b:'100,40 100,68 102,100 122,76 100,122 102,156 100,190',w:'manc'},
 triceps:{a:'104,42 102,70 100,100 122,78 98,122 100,156 98,190',b:'104,42 102,70 100,100 108,132 98,122 100,156 98,190',w:'cable:138,4'},
 copa:{a:'102,48 100,74 108,42 78,58 100,126 102,158 100,190',b:'102,48 100,74 108,42 118,10 100,126 102,158 100,190',w:'manc'},
 rumano:{a:'100,36 100,62 102,92 104,122 100,114 102,152 100,190',b:'150,88 130,100 132,130 132,160 74,116 98,150 100,190',w:'barra'},
 prensa:{a:'38,100 56,120 70,148 96,156 90,160 104,110 140,116',b:'38,100 56,120 70,148 96,156 90,160 132,118 172,84',fondo:'<path d="M40 112L84 172H112" fill="none" stroke="#5a6890" stroke-width="10" stroke-linecap="round"/>',placa:1},
 femoral:{a:'74,54 76,82 92,108 104,128 78,134 122,136 170,142',b:'74,54 76,82 92,108 104,128 78,134 122,136 114,184',fondo:banco(62,144,56),peso:6},
 cuadriceps:{a:'70,54 72,82 82,114 84,138 76,134 122,134 120,184',b:'70,54 72,82 82,114 84,138 76,134 122,134 170,128',fondo:banco(60,144,58)+'<path d="M62 70V150" stroke="#5a6890" stroke-width="8" stroke-linecap="round"/>',peso:6},
 hip:{a:'46,110 62,128 86,146 110,150 108,176 142,142 148,188',b:'42,118 62,128 88,126 112,118 112,126 148,138 148,188',w:'cadera',fondo:banco(30,138,44)},
 gemelo:{a:'100,42 100,70 108,100 114,126 100,124 102,158 100,190',b:'100,26 100,54 108,84 114,110 100,108 102,142 100,174',fondo:'<path d="M94 196H130" stroke="#5a6890" stroke-width="7" stroke-linecap="round"/>'},
 lateral:{a:'100,40 100,68 74,98 70,130 100,122 84,156 78,190',b:'100,40 100,68 62,66 28,62 100,122 84,156 78,190',w:'manc',frente:1},
 posterior:{a:'140,82 122,96 128,130 130,160 74,116 98,150 94,190',b:'140,82 122,96 110,70 92,52 74,116 98,150 94,190',w:'manc'},
 abduccion:{a:'96,42 96,70 112,94 130,104 96,122 96,156 96,190',b:'88,44 90,72 112,94 130,104 96,122 66,148 44,176',fondo:'<path d="M132 90V190" stroke="#5a6890" stroke-width="6"/>',dos:'108,154 106,190'},
 rotacion:{a:'100,40 100,68 100,104 84,112 100,122 102,156 100,190',b:'100,40 100,68 100,104 134,108 100,122 102,156 100,190',w:'cable:20,108'},
 pallof:{a:'100,40 100,68 90,102 114,90 100,122 110,156 104,190',b:'100,40 100,68 128,82 158,84 100,122 110,156 104,190',w:'cable:10,86'},
 lumbar:{a:'158,156 140,140 138,166 122,156 100,110 78,144 60,180',b:'164,56 144,68 134,94 126,76 100,110 78,144 60,180',fondo:'<path d="M94 122L120 190M62 190H130" stroke="#5a6890" stroke-width="8" stroke-linecap="round"/>'},
 bicho:{a:'34,160 56,170 58,138 60,108 110,174 118,134 150,136',b:'34,160 56,170 34,156 12,150 110,174 148,166 186,164',dos:'118,134 150,136',dosb:'118,134 150,136'},
 perro:{a:'54,98 72,112 74,146 76,180 130,116 130,178 166,182',b:'54,96 72,110 40,106 8,104 130,116 164,110 196,108',dos:'130,178 166,182',dosb:'130,178 166,182'},
 plancha:{a:'34,126 54,136 54,174 84,176 112,146 144,160 176,176',b:'34,122 54,132 54,174 84,176 112,138 144,156 176,176'}};
const REGLAS=[[/pallof/,'pallof'],[/plancha/,'plancha'],[/bicho/,'bicho'],[/perro/,'perro'],[/lumbar/,'lumbar'],[/femoral/,'femoral'],[/rumano|peso muerto/,'rumano'],[/hip thrust|puente|elevacion de cadera/,'hip'],[/abduccion/,'abduccion'],[/cuadriceps/,'cuadriceps'],[/prensa|sentadilla|zancada/,'prensa'],[/gemelo/,'gemelo'],[/rotacion externa/,'rotacion'],[/posterior|pajaros|face pull/,'posterior'],[/lateral/,'lateral'],[/militar/,'militar'],[/sobre la cabeza|frances/,'copa'],[/triceps/,'triceps'],[/apertura|pec fly/,'aperturas'],[/fondos/,'fondos'],[/inclinado/,'inclinado'],[/banca|press de pecho|press plano/,'banca'],[/jalon|dominada|pullover/,'jalon'],[/remo a un brazo/,'remo1'],[/remo/,'remo'],[/curl/,'curl']];
const clave=n=>REGLAS.find(r=>r[0].test(sinTildes(n)))?.[1];
function muneco(k){const m=M[k],A=P(m.a),B=P(m.b),quieto=matchMedia('(prefers-reduced-motion:reduce)').matches;
  const anim=(attr,x,y)=>x===y||quieto?'':`<animate attributeName="${attr}" values="${x};${y};${x}" dur="2.6s" repeatCount="indefinite" calcMode="spline" keyTimes="0;.5;1" keySplines=".45 0 .55 1;.45 0 .55 1"/>`;
  const linea=(f,col,w)=>{const a=f(A),b=f(B);return`<path d="${a}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round">${anim('d',a,b)}</path>`};
  const d=(...p)=>'M'+p.map(q=>q.join(' ')).join('L');
  const punto=(f,r,col,extra='')=>{const a=f(A),b=f(B);return`<circle cx="${a[0]}" cy="${a[1]}" r="${r}" fill="${col}" ${extra}>${anim('cx',a[0],b[0])}${anim('cy',a[1],b[1])}</circle>`};
  const D=m.dos?P(m.dos):null,D2=m.dosb?P(m.dosb):D,pierna2=()=>{if(!D)return'';const a=d(A[4],...D),b=d(B[4],...D2);return`<path d="${a}" fill="none" style="stroke:var(--lejos)" stroke-width="13" stroke-linecap="round" stroke-linejoin="round">${anim('d',a,b)}</path>`};
  const espejo=p=>[200-p[0],p[1]];
  let g=m.fondo||'';
  if(m.w?.startsWith('cable:')){const o=m.w.slice(6).split(',');g+=linea(Q=>d(o,Q[3]),'#8a97bd',2.5)+`<circle cx="${o[0]}" cy="${o[1]}" r="6" fill="#8a97bd"/>`}
  g+=pierna2();
  if(m.frente){g+=linea(Q=>d(espejo(Q[1]),espejo(Q[2]),espejo(Q[3])),'var(--cuerpo)',12)+linea(Q=>d(espejo(Q[4]),espejo(Q[5]),espejo(Q[6])),'var(--cuerpo)',15)+punto(Q=>espejo(Q[3]),9,'#ff4a3d')}
  g+=linea(Q=>d(Q[1],Q[4]),'var(--cuerpo)',20)+linea(Q=>d(Q[4],Q[5],Q[6]),'var(--cuerpo)',15)+punto(Q=>Q[0],14,'var(--cuerpo)')+linea(Q=>d(Q[1],Q[2],Q[3]),'#ff8a5c',12);
  if(m.w==='barra')g+=punto(Q=>Q[3],19,'none','stroke="#3d6bff" stroke-width="8"')+punto(Q=>Q[3],5,'#fff');
  else if(m.w==='manc'||m.w?.startsWith('cable:'))g+=punto(Q=>Q[3],9,'#ff4a3d');
  else if(m.w==='cadera')g+=punto(Q=>[Q[4][0],Q[4][1]-16],17,'none','stroke="#3d6bff" stroke-width="8"');
  if(m.peso!=null)g+=punto(Q=>Q[m.peso],10,'#ff4a3d');
  if(m.placa)g+=linea(Q=>d([Q[6][0]-14,Q[6][1]-20],[Q[6][0]+14,Q[6][1]+20]),'#3d6bff',10);
  return`<svg class="muneco" viewBox="0 -24 200 228" role="img" aria-label="Animación del ejercicio">${g}</svg>`}
function como(ex,texto){const k=clave(ex.name);capa('como',`<button class="x" data-a="xcierra" data-v="como" aria-label="Cerrar">✕</button><h2 class="grande">${esc(ex.name)}</h2>${k?`<div class="escena">${muneco(k)}</div>`:''}<div class="texto">${texto}</div>`)}

const A={xcierra(id){cerrar(id)},xmes(){abrirMes()},xsig(){if(H.i<H.n-1){H.i++;historia()}},xant(){if(H.i){H.i--;historia()}},
  xshare(){const d=H.d;compartir({cifra:String(d.dias),uni:d.dias===1?'entreno':'entrenos',titulo:`Mi ${d.nombre.toLowerCase()}`,stats:[[nf(d.vol),'kg movidos'],[d.series,'series'],[d.estrella?MUS[d.estrella[0]].split(' ')[0]:'—','músculo estrella']],hot:d.hot})},
  xver(){bienvenida(true)},
  xpaso(v){if(v){const[k,x]=v.split(':');W[k]=x}W.i++;paso()},xvuelve(){W.i--;W.err='';paso()},
  xpeso(){const v=num($('b-peso').value);if(!(v>=35&&v<=250)){W.err='Escribe un peso entre 35 y 250 kilos.';return paso()}W.err='';W.peso=v;W.i++;paso()},
  xcrea(){if(!W.previa)crea();W.i++;paso()},
  xavisos(){if(!W.previa)recordar();A.xfin()},xfin(){cerrar('bienvenida');if(!W.previa)scrollTo(0,0)}};
return{A,record,encendido,botonMes,bienvenida,como,muneco,clave,claves:Object.keys(M)}};
