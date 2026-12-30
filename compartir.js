// Compartir: tarjetas de sesión, semana, mes, progreso y récord, en varios formatos y fondos. Todo se dibuja en el móvil.
window.Compartir=function(c){
const{S,raw,esc,kg,today,addDays,wd,fd,SES,DAYS,dowDe,hist,pt,kilos,musculos,calientes,logroDe,racha,nivelZona,toast,LS,sum,activos,datosMes,mesDe}=c;
const nf=n=>new Intl.NumberFormat('es-ES').format(Math.round(n)),limpio=n=>n.replace(/ \(.*\)$/,''),mayus=t=>t[0].toUpperCase()+t.slice(1);
const FMT={historia:['Historia',1080,1920],post:['Publicación',1080,1350],cuadro:['Cuadrado',1080,1080]};
const FONDO={negro:'Negro',claro:'Claro',volt:'Lima',foto:'Tu foto',trans:'Sin fondo'};
const COL={negro:{ink:'#fff',dim:'#a1a1a8',acc:'#d8ff1f',piel:'#343438',m1:'#d8ff1f',m2:'#7d9421'},claro:{ink:'#0b0b0c',dim:'#5c5c64',acc:'#3f6212',piel:'#d3d3d8',m1:'#5f8f14',m2:'#a9c077'},
  volt:{ink:'#0a0a0f',dim:'#39450a',acc:'#0a0a0f',piel:'#b7d91a',m1:'#0a0a0f',m2:'#667a10'},foto:{ink:'#fff',dim:'#e4e4e8',acc:'#d8ff1f',piel:'#ffffff40',m1:'#d8ff1f',m2:'#a3bf2c'},trans:{ink:'#fff',dim:'#f0f0f2',acc:'#d8ff1f',piel:'#2a2a2ecc',m1:'#d8ff1f',m2:'#7d9421'}};
let K=null,P={fmt:'historia',fondo:'negro',oc:false,...(LS.get('sp-share')||{})},FOTO=null,BLOB=null,turno=0;
if(P.fondo==='foto')P.fondo='negro';
const guarda=()=>LS.set('sp-share',{fmt:P.fmt,fondo:P.fondo,oc:P.oc});

// ---------- qué se cuenta en cada tarjeta
const kindDe=(id,e)=>e.kind||raw.ex[e.sub||id]?.kind;
const vol=L=>sum(L.flatMap(s=>Object.entries(s.e||{}).map(([id,e])=>kilos(e)*(kindDe(id,e)==='mancuerna'?2:1))));
const series=L=>sum(L.flatMap(s=>Object.values(s.e||{}).map(e=>e.reps.length)));
const nombreSes=s=>limpio(s.dayName||'Entreno');
function filas(s){return Object.entries(s.e||{}).map(([id,e])=>{const seg=/cada repetición, (\d+) segundos/.exec(e.name),r=seg?e.reps.map(x=>x*seg[1]+' s').join(' · '):e.reps.join(' · ');
  return[limpio(e.name),P.oc||!e.w&&!e.ws?r:e.ws?e.reps.map((x,i)=>kg(e.ws[i])+'×'+x).join(' · '):`${kg(e.w)} kg × ${r}`]})}
function tSesion(s,lista){const E=Object.values(s.e||{}),L=logroDe(s),n=series([s]),base={fecha:fd(s.date),stats:P.oc?[[n,'series'],[E.length,E.length===1?'ejercicio':'ejercicios'],[sum(E.flatMap(e=>e.reps)),'repeticiones']]:[[nf(vol([s])),'kg movidos'],[n,'series'],[E.length,E.length===1?'ejercicio':'ejercicios']],
    texto:`${nombreSes(s)}, ${fd(s.date)}\n${filas(s).map(([a,b])=>`• ${a}: ${b}`).join('\n')}\n${P.oc?'':nf(vol([s]))+' kg movidos en '}${n} series`};
  if(lista)return{...base,titulo:nombreSes(s),lista:filas(s)};
  return P.oc?{...base,cifra:String(n),uni:'series',titulo:nombreSes(s),hot:L.hot}:{...base,cifra:L.cifra,uni:L.uni,titulo:L.cifra[0]==='+'?limpio(L.titulo):`movidos en ${nombreSes(s)}`,hot:L.hot,...(L.cifra[0]==='+'?{}:{stats:[[sum(E.flatMap(e=>e.reps)),'repeticiones'],...base.stats.slice(1)]})}}
function tSemana(ini){const fin=addDays(ini,6),L=SES().filter(s=>s.date>=ini&&s.date<=fin),D=new Set(L.map(s=>s.date)),R=DAYS().filter(d=>!d.off&&!d.extra),plan=new Set(R.map(dowDe).filter(x=>x>=0&&x!=null)).size||Math.min(5,R.length),n=D.size,esta=ini===addDays(today(),-wd(today())),r=esta?racha():0;
  const tercero=r>1?[r,'semanas seguidas']:[new Set(L.flatMap(s=>Object.values(s.e||{}).map(e=>e.name))).size,'ejercicios'];
  return{fecha:`${fd(ini)} a ${fd(fin)}`,cifra:String(n),uni:plan>=n&&plan?`de ${plan}`:n===1?'día':'días',titulo:esta?'Mi semana de entreno':'Una semana de entreno',dias:[0,1,2,3,4,5,6].map(i=>D.has(addDays(ini,i))),
    hot:calientes(L.flatMap(s=>Object.values(s.e||{}).map(e=>e.name))),stats:[P.oc?[sum(L.flatMap(s=>Object.values(s.e||{}).flatMap(e=>e.reps))),'repeticiones']:[nf(vol(L)),'kg movidos'],[series(L),'series'],tercero],
    texto:`Mi semana: ${n} ${n===1?'entreno':'entrenos'} y ${series(L)} series${P.oc?'':`, ${nf(vol(L))} kg movidos`}`}}
function tMes(d){return{fecha:d.nombre,cifra:String(d.dias),uni:d.dias===1?'día':'días',titulo:`Mi ${d.nombre.toLowerCase()} entrenando`,hot:d.hot,
    stats:[...(P.oc?[]:[[nf(d.vol),'kg movidos']]),[d.series,'series'],...(d.top?[[P.oc?`+${Math.round((d.top.b/d.top.a-1)*100)} %`:`+${kg(d.top.b-d.top.a)} kg`,limpio(d.top.name).toLowerCase()]]:[])],
    texto:`Mi ${d.nombre.toLowerCase()}: ${d.dias} días entrenados y ${d.series} series${P.oc?'':`, ${nf(d.vol)} kg movidos`}`}}
const curva=id=>pt(hist(id).filter(s=>!s.deload),raw.ex[id]?.kind).filter(p=>p.v>0);
function tProgreso(id){const e=raw.ex[id],p=curva(id),a=p[0],b=p.at(-1),pc=Math.round((b.v/a.v-1)*100),cor=e.kind==='corporal',u=cor?'reps':'kg',sube=pc>0;
  return{fecha:`${fd(a.d)} a ${fd(b.d)}`,cifra:sube?`+${pc}`:String(p.length),uni:sube?'%':'sesiones',titulo:limpio(e.name),sub:cor?'Repeticiones de la mejor serie':'Fuerza estimada a una repetición',curva:p.slice(-40).map(q=>q.v),
    stats:P.oc&&!cor?[[p.length,'sesiones']]:[[`${kg(Math.round(a.v))} ${u}`,'al empezar'],[`${kg(Math.round(b.v))} ${u}`,'ahora'],[p.length,'sesiones']],
    texto:`${limpio(e.name)}: ${sube?`+${pc} % desde el ${fd(a.d)}`:`${p.length} sesiones`}${P.oc&&!cor?'':` (de ${kg(Math.round(a.v))} a ${kg(Math.round(b.v))} ${u})`}`}}
function tRecord(o){const pc=Math.max(1,Math.round((o.w/o.antes-1)*100));return{fecha:fd(S.date||today()),cifra:P.oc?`+${pc}`:`+${kg(o.w-o.antes)}`,uni:P.oc?'%':'kg',titulo:`Nuevo récord en ${limpio(o.name).toLowerCase()}`,hot:calientes([o.name]),
    stats:P.oc?[[o.reps,'repeticiones']]:[[`${kg(o.antes)} kg`,'antes'],[`${kg(o.w)} kg`,'ahora'],[o.reps,'repeticiones']],texto:`Nuevo récord en ${limpio(o.name).toLowerCase()}: ${P.oc?`+${pc} %`:`${kg(o.w)} kg × ${o.reps}`}`}}
const conCurva=()=>{const V=new Set();return activos().filter(e=>{const k=limpio(e.name);if(V.has(k)||curva(e.id).length<2)return false;V.add(k);return true})};
const TIPO={resumen:['Resumen',()=>K.ses&&tSesion(K.ses)],lista:['Ejercicios',()=>K.ses&&tSesion(K.ses,true)],record:['Récord',()=>K.rec&&tRecord(K.rec)],
  semana:['Semana',()=>K.ini&&tSemana(K.ini)],mes:['Mes',()=>K.mes&&tMes(K.mes)],progreso:['Progreso',()=>K.ex&&tProgreso(K.ex)]};

// ---------- dibujo
function pinta(cv,T){const[,w,h]=FMT[P.fmt],F=P.fondo==='foto'&&!FOTO?'negro':P.fondo,q=COL[F],g=cv.getContext('2d');cv.width=w;cv.height=h;
  if(F==='negro'){const d=g.createRadialGradient(w/2,0,50,w/2,0,h*.8);d.addColorStop(0,'#1c1f10');d.addColorStop(1,'#000');g.fillStyle=d;g.fillRect(0,0,w,h)}
  else if(F==='claro'||F==='volt'){g.fillStyle=F==='claro'?'#f4f4f5':'#d8ff1f';g.fillRect(0,0,w,h)}
  else if(F==='foto'){const e=Math.max(w/FOTO.width,h/FOTO.height),a=FOTO.width*e,b=FOTO.height*e;g.drawImage(FOTO,(w-a)/2,(h-b)/2,a,b);
    const lleno=T.lista||T.curva,d=g.createLinearGradient(0,0,0,h);d.addColorStop(0,'#000a');d.addColorStop(.22,lleno?'#0009':'#0000');d.addColorStop(.45,lleno?'#000a':'#0002');d.addColorStop(1,'#000e');g.fillStyle=d;g.fillRect(0,0,w,h)}
  const sombra=F==='trans'||F==='foto',m=76,util=w-2*m;
  const conSombra=f=>{g.save();if(sombra){g.shadowColor='#000b';g.shadowBlur=18}f();g.restore()};
  // el texto encoge hasta caber, nunca se aplasta
  const mide=(x,px,max)=>{do g.font=`700 ${px}px Geist,sans-serif`;while(g.measureText(x).width>max&&(px-=2)>18);return px};
  const t=(x,px,col,X,y,{al='center',max=util}={})=>conSombra(()=>{x=String(x);px=mide(x,px,max);g.textAlign=al;g.fillStyle=col;g.fillText(x,X,y)});
  const parte=(x,px,max)=>{g.font=`700 ${px}px Geist,sans-serif`;if(g.measureText(x).width<=max)return[x];const W=x.split(' ');let a='',i=0;while(i<W.length-1&&g.measureText((a+' '+W[i]).trim()).width<=max*.95)a=(a+' '+W[i++]).trim();return a?[a,W.slice(i).join(' ')]:[x]};
  // en una historia, Instagram tapa la franja de arriba y la de abajo
  const arriba=P.fmt==='historia'?250:80,abajo=P.fmt==='historia'?h-330:h-70,bajo=P.fmt==='cuadro';
  t('liftboom',44,q.ink,m,arriba+20,{al:'left'});t(T.fecha,34,q.dim,w-m,arriba+20,{al:'right',max:util*.6});
  // cifras de abajo
  const n=T.stats.length,an=util/n;T.stats.forEach(([v,x],i)=>{const X=m+an*(i+.5);t(v,76,q.ink,X,abajo-52,{max:an-24});t(x,31,q.dim,X,abajo,{max:an-20})});
  // bloque principal: cifra y título, con su altura; el resto es para la figura, la lista o la curva
  const lin=parte(T.titulo,bajo?52:62,util),pxC=bajo?170:P.fmt==='historia'?250:210,alto=(T.cifra?pxC*.86:0)+lin.length*(bajo?60:72)+(T.sub?48:0);
  const solo=F==='foto'&&!T.lista&&!T.curva&&!T.dias;let y=solo?abajo-190-alto:arriba+60;
  if(T.cifra){y+=pxC*.8;const u=' '+T.uni;let px=pxC;const ancho=()=>{g.font=`700 ${px}px Geist,sans-serif`;const a=g.measureText(T.cifra).width;g.font=`700 ${px*.42}px Geist,sans-serif`;return[a,g.measureText(u).width]};let[a,b]=ancho();while(a+b>util){px-=6;[a,b]=ancho()}
    const x0=(w-a-b)/2;t(T.cifra,px,q.acc,x0,y,{al:'left',max:1e4});t(u,px*.42,q.acc,x0+a,y,{al:'left',max:1e4});y+=pxC*.06}
  for(const l of lin){y+=bajo?60:72;t(l,bajo?52:62,q.ink,w/2,y)}
  if(T.sub){y+=48;t(T.sub,34,q.dim,w/2,y)}
  if(solo)return;
  let y0=y+(bajo?28:50),y1=abajo-(bajo?140:165);
  if(T.dias){const r=bajo?38:48,paso=util/7;T.dias.forEach((si,i)=>{const X=m+paso*(i+.5),Y=y0+r;conSombra(()=>{g.beginPath();g.arc(X,Y,r,0,7);if(si){g.fillStyle=q.m1;g.fill()}else{g.strokeStyle=q.dim;g.lineWidth=4;g.stroke()}});
    g.save();g.font=`700 ${r*.8}px Geist,sans-serif`;g.textAlign='center';g.fillStyle=si?(F==='claro'?'#fff':F==='volt'?'#d8ff1f':'#0a0a0f'):q.dim;g.fillText('LMXJVSD'[i],X,Y+r*.29);g.restore()});y0+=2*r+(bajo?24:44)}
  if(T.lista){const R=T.lista,max=bajo?74:98,min=bajo?58:66,cab=Math.max(1,Math.floor((y1-y0)/min)),ver=R.length>cab?R.slice(0,cab-1):R,filasN=ver.length+(R.length>cab?1:0),al=Math.min(max,(y1-y0)/filasN);let Y=y0+Math.max(0,(y1-y0-al*filasN)/2);
    const px=Math.min(40,al*.46);for(const[a,b]of ver){Y+=al;g.fillStyle=q.dim;g.globalAlpha=.25;g.fillRect(m,Y,util,2);g.globalAlpha=1;g.font=`700 ${px}px Geist,sans-serif`;const wb=Math.min(util*.5,g.measureText(b).width);t(b,px,q.acc,w-m,Y-al*.33,{al:'right',max:util*.5});t(a,px,q.ink,m,Y-al*.33,{al:'left',max:util-wb-28})}
    if(R.length>cab)t(`y ${R.length-ver.length} más`,px,q.dim,w/2,Y+al*.67)}
  else if(T.curva){const V=T.curva,lo=Math.min(...V),k=Math.max(...V)-lo||1,al=Math.min(y1-y0,620),Y0=y0+(y1-y0-al)/2,X=i=>m+20+i*(util-40)/(V.length-1),Y=v=>Y0+al-30-(v-lo)/k*(al-60);
    const linea=()=>{g.beginPath();V.forEach((v,i)=>i?g.lineTo(X(i),Y(v)):g.moveTo(X(i),Y(v)))};
    const d=g.createLinearGradient(0,Y0,0,Y0+al);linea();g.lineTo(X(V.length-1),Y0+al);g.lineTo(X(0),Y0+al);g.closePath();g.save();g.globalAlpha=.22;d.addColorStop(0,q.m1);d.addColorStop(1,q.m1+'00');g.fillStyle=d;g.fill();g.restore();
    conSombra(()=>{linea();g.strokeStyle=q.m1;g.lineWidth=10;g.lineJoin=g.lineCap='round';g.stroke();for(const i of[0,V.length-1]){g.beginPath();g.arc(X(i),Y(V[i]),i?18:12,0,7);g.fillStyle=q.m1;g.fill()}})}
  else if(T.hot&&y1-y0>160){const e=Math.min((y1-y0)/1448,(util-40)/1448),ax=724*e,x0=(w-2*ax)/2,Y=y0+(y1-y0-1448*e)/2;
    for(const[cara,X]of[['d',x0],['e',x0+ax]]){g.save();g.translate(X,Y);g.scale(e,e);if(cara==='e')g.translate(-724,0);
      for(const[z,L]of Object.entries(ANATOMIA[cara])){const v=nivelZona(cara,z,T.hot);g.fillStyle=v>=1?q.m1:v?q.m2:q.piel;for(const x of L)g.fill(new Path2D(x))}g.restore()}}}

// ---------- pantalla
const T=()=>TIPO[K.tipo][1]();
async function dibuja(){const n=++turno;BLOB=null;try{await document.fonts.load('700 100px Geist')}catch{}
  const cv=document.querySelector('#comp canvas');if(!cv||n!==turno)return;pinta(cv,T());cv.className=P.fondo==='trans'?'trans':'';
  const b=await new Promise(ok=>cv.toBlob(ok,'image/png'));if(n===turno)BLOB=b}
const chip=(a,v,t,on)=>`<button data-a="${a}" data-v="${v}" aria-pressed="${on}">${t}</button>`;
function abre(){let d=document.getElementById('comp');const y=d?.scrollTop||0,F=d?[...d.querySelectorAll('.fila')].map(x=>x.scrollLeft):[],nueva=!d;
  if(!d){d=document.createElement('div');d.id='comp';d.className='capa';d.setAttribute('role','dialog');d.setAttribute('aria-modal','true');d.setAttribute('aria-label','Compartir');document.body.append(d)}
  const ej=K.tipo==='progreso'?conCurva():[];
  d.innerHTML=`<h2>Compartir</h2><button class="x" data-a="shx" aria-label="Cerrar">✕</button><div class="vista"><canvas role="img" aria-label="Vista previa de la imagen"></canvas></div>
  <p class="t">Qué</p><div class="fila" role="group" aria-label="Qué compartir">${Object.entries(TIPO).filter(([k])=>({resumen:K.ses,lista:K.ses,record:K.rec,semana:K.ini,mes:K.mes,progreso:K.ex})[k]).map(([k,[t]])=>chip('shtipo',k,t,K.tipo===k)).join('')}</div>
  ${ej.length?`<select id="sh-ex" aria-label="Ejercicio">${ej.map(e=>`<option value="${esc(e.id)}" ${limpio(e.name)===limpio(raw.ex[K.ex].name)?'selected':''}>${esc(limpio(e.name))}</option>`).join('')}</select>`:''}
  <p class="t">Formato</p><div class="fila" role="group" aria-label="Formato">${Object.entries(FMT).map(([k,[t]])=>chip('shfmt',k,t,P.fmt===k)).join('')}</div>
  <p class="t">Fondo</p><div class="fila" role="group" aria-label="Fondo">${Object.entries(FONDO).map(([k,t])=>k==='foto'?`<label for="sh-foto" aria-pressed="${P.fondo==='foto'}">${FOTO?'Cambiar foto':t}</label>`:chip('shfondo',k,t,P.fondo===k)).join('')}</div><input id="sh-foto" type="file" accept="image/*" hidden>
  <div class="fila">${chip('shoc','','Ocultar pesos',P.oc)}</div>
  <button class="go" data-a="shya">Compartir imagen</button><div class="tres"><button data-a="shguarda">Guardar</button><button data-a="shcopia">Copiar imagen</button><button data-a="shtexto">Enviar texto</button></div>
  <p>${P.fondo==='trans'?'Copia la imagen y pégala encima de tu foto o vídeo en una historia.':'Al compartir, elige Instagram, WhatsApp o la app que quieras.'}</p>`;
  d.scrollTop=y;[...d.querySelectorAll('.fila')].forEach((x,i)=>x.scrollLeft=F[i]||0);if(nueva)d.querySelector('.x').focus({preventScroll:true});dibuja()}
function inicia(tipo,o){const s=o.ses||null,m=mesDe(),ini=o.ini||addDays(s?.date||today(),-wd(s?.date||today()));
  const ej=conCurva(),propio=s&&ej.find(e=>Object.values(s.e||{}).some(x=>limpio(x.name)===limpio(e.name)));
  K={tipo,ses:s,rec:o.rec||null,ini:SES().some(x=>x.date>=ini&&x.date<=addDays(ini,6))?ini:null,mes:o.mes||(m?datosMes(m):null),ex:o.ex||propio?.id||ej[0]?.id||null};
  document.getElementById('animo')?.remove();abre()}
const nombre=()=>`liftboom-${K.tipo}-${today()}.png`;
const baja=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(BLOB);a.download=nombre();a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1e4);toast('✓ Imagen guardada')};
const listo=()=>BLOB||(toast('Preparando la imagen. Prueba otra vez.'),null);
document.addEventListener('change',async ev=>{const t=ev.target;if(t.id==='sh-ex'){K.ex=t.value;dibuja()}
  if(t.id==='sh-foto'&&t.files[0])try{FOTO=await createImageBitmap(t.files[0],{imageOrientation:'from-image'});P.fondo='foto';abre()}catch{toast('No se ha podido abrir la foto.')}});
const A={shx(){document.getElementById('comp')?.remove();turno++},shtipo(v){K.tipo=v;abre()},shfmt(v){P.fmt=v;guarda();abre()},shfondo(v){P.fondo=v;guarda();abre()},shoc(){P.oc=!P.oc;guarda();abre()},
  async shya(){if(!listo())return;const f=new File([BLOB],nombre(),{type:'image/png'});if(!navigator.canShare?.({files:[f]}))return baja();try{await navigator.share({files:[f]})}catch(e){if(e?.name!=='AbortError')toast('No se ha podido compartir. Prueba con Guardar.')}},
  shguarda(){if(listo())baja()},
  async shcopia(){if(!listo())return;try{await navigator.clipboard.write([new ClipboardItem({'image/png':BLOB})]);toast('✓ Imagen copiada')}catch{toast('Este navegador no deja copiar imágenes. Usa Guardar.')}},
  async shtexto(){const text=T().texto+'\n\nApuntado con LiftBoom';try{if(navigator.share)await navigator.share({text});else{await navigator.clipboard.writeText(text);toast('✓ Texto copiado')}}catch(e){if(e?.name!=='AbortError')toast('No se ha podido enviar el texto.')}},
  shses(id){const s=raw.ses[id];if(s)inicia('resumen',{ses:s})},shsem(ini){inicia('semana',{ini})},shex(id){inicia('progreso',{ex:id})}};
return{A,sesion:s=>s&&inicia('resumen',{ses:s}),mes:d=>inicia('mes',{mes:d}),record:rec=>inicia('record',{rec})}};
