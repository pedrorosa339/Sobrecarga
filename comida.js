// Apartado de comida: platos guardados, registro del día, peso y cintura, código de barras.
function Comida({S,raw,put,esc,kg,num,today,iso,fd,uid,toast,render}){
const FRESCOS=[["Pechuga de pollo (cruda)",120,22.5,0.0,2.6],["Pechuga de pavo (cruda)",114,23.3,0.0,2.3],["Ternera magra picada (cruda)",137,21.4,0.0,5.0],["Solomillo de cerdo (crudo)",109,20.9,0.0,2.2],["Salmón (crudo)",208,20.4,0.0,13.4],["Bacalao (crudo)",82,17.8,0.0,0.7],["Atún al natural (lata, escurrido)",86,19.4,0.0,1.0],["Gambas (crudas)",71,13.6,0.9,1.0],["Huevo entero",143,12.6,0.7,9.5],["Claras de huevo",52,10.9,0.7,0.2],["Leche semidesnatada",50,3.3,4.8,2.0],["Yogur griego natural 0 %",59,10.2,3.6,0.4],["Mozzarella",254,24.3,2.8,15.9],["Arroz blanco (crudo)",365,7.1,80.0,0.7],["Arroz blanco (cocido)",130,2.7,28.2,0.3],["Pasta (seca)",371,13.0,74.7,1.5],["Copos de avena",379,13.2,67.7,6.5],["Pan integral",252,12.4,42.7,3.5],["Patata (cruda)",77,2.0,17.5,0.1],["Lentejas cocidas",116,9.0,20.1,0.4],["Garbanzos cocidos",164,8.9,27.4,2.6],["Aceite de oliva",884,0.0,0.0,100.0],["Aguacate",160,2.0,8.5,14.7],["Almendras",579,21.1,21.6,49.9],["Plátano",89,1.1,22.8,0.3],["Manzana",52,0.3,13.8,0.2],["Fresas",32,0.7,7.7,0.3],["Tomate",18,0.9,3.9,0.2],["Calabacín",17,1.2,3.1,0.3],["Cebolla",40,1.1,9.3,0.1]].map(([name,kcal,p,c,f],i)=>({id:'usda'+i,name,unit:'g',kcal,p,c,f,src:'usda'}));
const COLS=['kcal','p','c','f'],CAT={des:'Desayuno',alm:'Comida',cen:'Cena',otr:'Snack y postre'};
const r0=v=>Math.round(v),r1=v=>Math.round(v*10)/10,N=v=>num(v)??0;
const shift=(d,n)=>{const t=new Date(d+'T12:00');t.setDate(t.getDate()+n);return iso(t)};
const date=()=>S.cd||today(),nutri=()=>raw.state.nutri||{};
const FOODS=()=>Object.entries(raw.food).map(([id,x])=>({id,...x}));
const findFood=id=>raw.food[id]?{id,...raw.food[id]}:FRESCOS.find(x=>x.id===id);
const per=(x,q)=>{const k=x.unit==='g'?q/100:q,o={};for(const c of COLS)o[c]=r1((x[c]||0)*k);return o};
const amount=(q,u)=>u==='g'?`${kg(q)} g`:q===1?'1 ración':`${kg(q)} raciones`;
const logs=d=>Object.entries(raw.log).map(([id,x])=>({id,...x})).filter(x=>x.date===d).sort((a,b)=>a.ts-b.ts);
const total=L=>COLS.reduce((o,c)=>(o[c]=L.reduce((s,x)=>s+(x[c]||0),0),o),{});
const go=v=>{S.f=v;scrollTo(0,0)};
const back=(t='Comida')=>`<button class="link" data-a="cgoback">‹ ${t}</button>`;
const field=(k,label,v,mode='decimal')=>`<div><label for="c-${k}">${label}</label><input id="c-${k}" data-cf="${k}" ${mode?`inputmode="${mode}"`:''} autocomplete="off" value="${esc(v??'')}"></div>`;
function addLog(x,q){const id=uid();put('log',id,{date:date(),ts:Date.now(),name:x.name,qty:q,unit:x.unit,food:x.id||null,...per(x,q)});
  if(x.id&&raw.food[x.id])put('food',x.id,{...raw.food[x.id],used:Date.now(),...(x.unit==='g'?{last:q}:{})});toast(`✓ ${x.name} apuntado`)}

// ---------- vista del día
function meter(label,v,goal,u){return`<div style="margin:8px 0 14px"><div class="row sp"><b>${label}</b><span>${r0(v)}${goal?` de ${r0(goal)}`:''} ${u}</span></div>${goal?`<div class="bar" style="margin-top:6px"><i style="width:${Math.min(100,v/goal*100)}%"></i></div>`:''}</div>`}
function avg(end){const v=[];for(let i=0;i<7;i++){const w=raw.body[shift(end,-i)]?.w;if(w)v.push(w)}return{n:v.length,v:v.reduce((a,b)=>a+b,0)/v.length}}
function waistIn(from,to){for(let i=from;i<=to;i++){const w=raw.body[shift(today(),-i)]?.waist;if(w)return w}return null}
function advice(){const a=avg(today()),b=avg(shift(today(),-14));
  if(a.n<3||b.n<3)return{text:'Para proponerte cambios necesito al menos 3 pesajes en los últimos 7 días y otros 3 de hace dos semanas.'};
  const rate=(a.v-b.v)/b.v/2,w1=waistIn(0,9),w0=waistIn(10,24),dw=w1&&w0?w1-w0:null;
  const facts=`Tu peso medio ${Math.abs(a.v-b.v)<.05?'no ha cambiado':`ha ${a.v>b.v?'subido':'bajado'} ${kg(r1(Math.abs(a.v-b.v)))} kg`} en dos semanas${dw==null?'':dw===0?' y la cintura sigue igual':` y la cintura ha ${dw>0?'subido':'bajado'} ${kg(r1(Math.abs(dw)))} cm`}.`;
  const d=(dw!=null&&dw>=1)||rate>.005?-150:rate<-.0075?150:0;
  return{d,text:facts+' '+(d<0?'Propongo bajar 150 kcal.':d>0?'Estás bajando deprisa: propongo subir 150 kcal para proteger el músculo.':'Sigue igual.')}}
function cuerpo(){const d=date(),x=raw.body[d]||{},a=avg(d),
  pts=Object.entries(raw.body).filter(([k,v])=>v.w&&k<=d&&k>shift(d,-60)).sort().map(([k,v])=>v.w);
  let svg='';if(pts.length>1){const lo=Math.min(...pts),hi=Math.max(...pts),s=hi-lo||1;
    svg=`<svg viewBox="0 0 300 70" style="width:100%;margin-top:10px" role="img" aria-label="Peso de los últimos 60 días"><polyline fill="none" stroke="var(--act)" stroke-width="3" points="${pts.map((v,i)=>`${4+i*292/(pts.length-1)},${62-(v-lo)/s*54}`).join(' ')}"/></svg>`}
  return`<h2>Peso y cintura</h2><div class="card"><div class="g3" style="grid-template-columns:1fr 1fr">${field('bw','Peso (kg)',x.w?kg(x.w):'')}${field('bc','Cintura (cm)',x.waist?kg(x.waist):'')}</div>
    <p><button data-a="cbody">Guardar medidas</button></p>${a.n?`<p>Media de 7 días: <b>${kg(r1(a.v))} kg</b> <span class="dim">(${a.n} ${a.n>1?'pesajes':'pesaje'})</span></p>`:'<p class="dim">Pésate en ayunas varios días a la semana. Importa la media, no un día suelto.</p>'}${svg}</div>`}
function dia(){const d=date(),L=logs(d),t=total(L),g=nutri();
  const h=`<h1>Comida</h1><div class="row sp"><button data-a="cday" data-v="-1" aria-label="Día anterior">‹</button><b>${d===today()?'Hoy':fd(d)}</b><button data-a="cday" data-v="1" aria-label="Día siguiente" ${d>=today()?'disabled':''}>›</button></div>`;
  let m=`<div class="hero">${meter('Proteína',t.p,g.p,'g')}${meter('Calorías',t.kcal,g.kcal,'kcal')}<p class="dim">Hidratos ${r0(t.c)} g · Grasa ${r0(t.f)} g</p><button class="link" data-a="cgogoal">${g.kcal?'Cambiar objetivos':'Poner mis objetivos'}</button></div>
  <button class="go" data-a="cgoadd">Añadir comida</button>`;
  if(L.length)m+=`<div class="list" style="margin-top:12px">${L.map(x=>`<div class="it"><b>${esc(x.name)}</b><button class="link bad" data-a="cdel" data-v="${esc(x.id)}">${S.del===x.id?'¿Seguro?':'Quitar'}</button><span>${amount(x.qty,x.unit)} · ${r0(x.p)} g prot · ${r0(x.kcal)} kcal</span></div>`).join('')}</div>`;
  if(g.kcal&&d===today()&&(!g.adj||shift(g.adj,14)<=d)){const a=advice();m+=`<div class="note"><p><b>Revisión de objetivos.</b> ${a.text}</p>${a.d?`<div class="row"><button data-a="cadj" data-v="${a.d}">Pasar a ${g.kcal+a.d} kcal</button><button data-a="cadj" data-v="0">Dejar ${g.kcal}</button></div>`:''}</div>`}
  return[h,m+cuerpo()]}

// ---------- añadir
function matches(){const F=S.f,norm=s=>String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase(),q=norm(F.q||'').split(/\s+/).filter(Boolean);
  return[...FOODS(),...FRESCOS].filter(x=>q.every(w=>norm(x.name).includes(w))&&(!F.cat||x.cat===F.cat)).sort((a,b)=>(b.used||0)-(a.used||0)||(a.src==='usda')-(b.src==='usda')||a.name.localeCompare(b.name,'es'))}
function results(){const L=matches().filter(x=>!S.f.edit||raw.food[x.id]),q=S.f.qty;return L.length?`<div class="list">${L.slice(0,40).map(x=>{const g=x.unit==='g',o=per(x,g?100:q);return`<button class="it" data-a="${S.f.edit?(g?'cgoprod':'cgodish'):g?'cgoprod':'cpick'}" data-v="${esc(x.id)}"><b>${esc(x.name)}</b><span class="r">${r0(o.kcal)} kcal</span><span>${r0(o.p)} g de proteína ${g?'por 100 g':''}</span></button>`}).join('')}</div>${L.length>40?`<p class="dim">Hay ${L.length-40} más: escribe para afinar.</p>`:''}`:'<p class="dim">No hay ninguno con ese nombre.</p>'}
function add(){const F=S.f,rec=FOODS().some(x=>x.src==='recetario');
  return[back()+'<h1>Añadir</h1>',`<div class="opt" style="grid-template-columns:1fr 1fr 1fr;margin-bottom:8px"><button data-a="cgoscan">Código de barras</button><button data-a="cgodish">Nuevo plato</button><button data-a="cgoquick">A mano</button></div>
  <label for="c-q">Buscar en tus platos y alimentos</label><input id="c-q" data-cq autocomplete="off" value="${esc(F.q||'')}">
  <div class="chips" role="group" aria-label="Momento"><button data-a="ccat" data-v="" aria-pressed="${!F.cat}">Todo</button>${Object.entries(CAT).map(([k,t])=>`<button data-a="ccat" data-v="${k}" aria-pressed="${F.cat===k}">${t}</button>`).join('')}</div>
  <div class="row" role="group" aria-label="Raciones" style="margin:8px 0"><span class="dim">Raciones</span>${[.5,1,1.5,2].map(v=>`<button data-a="cqty" data-v="${v}" aria-pressed="${F.qty===v}">${kg(v)}</button>`).join('')}</div>
  ${F.edit?'<p class="note">Toca un plato para cambiarlo o borrarlo.</p>':''}<div id="cres">${results()}</div>
  ${FOODS().length?`<button class="link" data-a="cedit">${F.edit?'Terminar de cambiar':'Cambiar o borrar mis platos'}</button>`:''}
  <p style="margin-top:16px"><label class="file">${rec?'Actualizar mi recetario':'Importar mi recetario'}<input type="file" id="cimp" accept=".json,application/json"></label></p>
  <p class="dim" style="font-size:13px">Productos envasados: Open Food Facts (licencia ODbL). Alimentos frescos: USDA.</p>`]}

// ---------- producto (por 100 g)
function prod(){const F=S.f,d=F.d,o=per({unit:'g',kcal:N(d.kcal),p:N(d.p),c:N(d.c),f:N(d.f)},N(d.g));
  return[back('Volver')+`<h1>${F.code&&!d.name?'Producto nuevo':esc(d.name)}</h1>`,`${F.msg?`<div class="note"><p>${esc(F.msg)}</p></div>`:''}<div class="card">${field('g','Cantidad (gramos)',d.g)}<p id="cprev"><b>${r0(o.kcal)} kcal · ${r0(o.p)} g de proteína</b></p></div>
  <button class="go" data-a="cpadd">Añadir</button>${F.id&&raw.food[F.id]?`<button class="link bad" data-a="cfdel">${S.del===F.id?'¿Seguro? Borrar de mis platos':'Borrar de mis platos'}</button>`:''}
  <h2>Datos por 100 g</h2><div class="card">${field('name','Nombre',d.name,'')}<div class="g3" style="grid-template-columns:1fr 1fr">${field('kcal','Calorías',d.kcal)}${field('p','Proteína (g)',d.p)}${field('c','Hidratos (g)',d.c)}${field('f','Grasa (g)',d.f)}</div>
  <p class="dim">${F.code?'Datos de Open Food Facts, rellenados por voluntarios. Compáralos con la etiqueta y corrige lo que haga falta.':'Puedes corregirlos.'}</p></div>`]}

// ---------- plato propio
const dishTotals=d=>{if(!d.ing.length)return{kcal:N(d.kcal),p:N(d.p),c:N(d.c),f:N(d.f)};const n=N(d.n)||1,o={};for(const c of COLS)o[c]=r1(d.ing.reduce((s,i)=>s+i[c]*N(i.g)/100,0)/n);return o};
const prevDish=()=>{const o=dishTotals(S.f.d);return`<b>Por ración: ${r0(o.kcal)} kcal · ${r0(o.p)} g de proteína</b>`};
function ingList(){const q=(S.f.iq||'').trim().toLowerCase();if(!q)return'';return`<div class="list">${[...FOODS().filter(x=>x.unit==='g'),...FRESCOS].filter(x=>x.name.toLowerCase().includes(q)).slice(0,8).map(x=>`<button class="it" data-a="cing" data-v="${esc(x.id)}"><b>${esc(x.name)}</b><span class="r">Poner</span></button>`).join('')||'<p class="dim" style="padding:0 16px">No está. Escanéalo antes o rellena los datos por ración.</p>'}</div>`}
function dish(){const F=S.f,d=F.d;
  return[back('Volver')+`<h1>${F.id?'Cambiar plato':'Nuevo plato'}</h1>`,`<div class="card">${field('name','Nombre',d.name,'')}${field('n','Raciones que salen',d.n,'numeric')}</div>
  <h2>Ingredientes del lote</h2><div class="card">${d.ing.map((x,i)=>`<div class="set" style="grid-template-columns:minmax(0,1fr) 90px auto"><span>${esc(x.name)}</span><input aria-label="Gramos de ${esc(x.name)}" data-cg="${i}" inputmode="decimal" value="${esc(x.g)}"><button class="link bad" data-a="cingdel" data-v="${i}">Quitar</button></div>`).join('')}
  <label for="c-iq">Añadir ingrediente (gramos en crudo salvo que ponga otra cosa)</label><input id="c-iq" data-ciq autocomplete="off" value="${esc(F.iq||'')}"><div id="cing">${ingList()}</div></div>
  ${d.ing.length?'':`<h2>O los datos por ración</h2><div class="card"><div class="g3" style="grid-template-columns:1fr 1fr">${field('kcal','Calorías',d.kcal)}${field('p','Proteína (g)',d.p)}${field('c','Hidratos (g)',d.c)}${field('f','Grasa (g)',d.f)}</div></div>`}
  <p id="cprev">${prevDish()}</p>${F.err?`<p class="bad" role="alert">${F.err}</p>`:''}<button class="go" data-a="cdsave">Guardar plato</button>${F.id?`<button class="link bad" data-a="cfdel">${S.del===F.id?'¿Seguro? Borrar plato':'Borrar plato'}</button>`:''}`]}

function quick(){const d=S.f.d;return[back('Volver')+'<h1>A mano</h1>',`<div class="card">${field('name','Qué has comido',d.name,'')}<div class="g3" style="grid-template-columns:1fr 1fr">${field('kcal','Calorías',d.kcal)}${field('p','Proteína (g)',d.p)}</div></div>${S.f.err?`<p class="bad" role="alert">${S.f.err}</p>`:''}<button class="go" data-a="cqadd">Añadir</button>`]}
function goals(){const d=S.f.d;return[back()+'<h1>Mis objetivos</h1>',`<div class="card">${field('kcal','Calorías al día',d.kcal,'numeric')}${field('p','Proteína al día (g)',d.p,'numeric')}<p class="dim">Para ganar músculo, la mejora se estanca hacia 1,6 g de proteína por kilo de peso y día, con un margen de 1,0 a 2,2 según la persona.</p></div>${S.f.err?`<p class="bad" role="alert">${S.f.err}</p>`:''}<button class="go" data-a="cgsave">Guardar objetivos</button>`]}

// ---------- código de barras
let stream=null,timer=null,lib=null,busy=false,starting=false;
function stop(){clearTimeout(timer);stream?.getTracks().forEach(t=>t.stop());stream=null}
function loadLib(){return lib=lib||new Promise((ok,ko)=>{const s=document.createElement('script');s.src='vendor/zxing-reader.js';
  s.onload=()=>{ZXingWASM.prepareZXingModule({overrides:{locateFile:(p,pre)=>p.endsWith('.wasm')?new URL('vendor/zxing_reader.wasm',location.href).href:pre+p}});ok()};
  s.onerror=()=>{lib=null;s.remove();ko()};document.head.append(s)})}
const status=t=>{const e=document.getElementById('cst');if(e)e.textContent=t};
async function camera(){const v=document.getElementById('cvid');if(!v)return stop();
  if(stream){if(v.srcObject!==stream){v.srcObject=stream;v.play().catch(()=>{})}return}
  if(starting)return;starting=true;
  try{const s=await navigator.mediaDevices.getUserMedia({video:{facingMode:'environment',width:{ideal:1280}},audio:false});
    if(S.tab!=='com'||S.f?.v!=='scan'){s.getTracks().forEach(t=>t.stop());return}
    stream=s;const el=document.getElementById('cvid');el.srcObject=s;await el.play();await loadLib();status('Apunta al código de barras.');loop()}
  catch{stop();status('No puedo usar la cámara. Escribe el número de debajo de las barras.')}
  finally{starting=false}}
const cv=document.createElement('canvas');
async function loop(){const v=document.getElementById('cvid');if(!stream||!v||S.f?.v!=='scan'||S.tab!=='com')return stop();
  if(v.videoWidth&&!document.hidden){cv.width=v.videoWidth;cv.height=v.videoHeight;const x=cv.getContext('2d',{willReadFrequently:true});x.drawImage(v,0,0);
    try{const r=await ZXingWASM.readBarcodes(x.getImageData(0,0,cv.width,cv.height),{formats:['EAN13','EAN8','UPCA','UPCE'],tryHarder:true,maxNumberOfSymbols:1});
      if(r[0]?.text&&stream&&S.f?.v==='scan')return lookup(r[0].text)}catch{status('El lector no ha podido arrancar. Escribe el número.');return}}
  timer=setTimeout(loop,200)}
async function lookup(code){if(busy)return;busy=true;stop();
  const saved=FOODS().find(x=>x.code===code);
  if(saved){openProd(saved);busy=false;return render()}
  status('Buscando '+code+'…');let p=null,msg='';
  try{const r=await fetch(`https://world.openfoodfacts.org/api/v2/product/${encodeURIComponent(code)}.json?fields=product_name,product_name_es,brands,nutriments,serving_quantity`,{signal:AbortSignal.timeout(12000)});
    if(r.ok)p=(await r.json()).product;else if(r.status!==404)msg='Open Food Facts no responde ahora. ';
    if(!p)msg+='No encuentro este producto: copia los datos de la etiqueta.'}
  catch{msg='Sin conexión con Open Food Facts: copia los datos de la etiqueta.'}
  busy=false;if(S.tab!=='com'||S.f?.v!=='scan')return;
  const n=p?.nutriments||{},v=k=>n[k]==null?'':String(r1(+n[k]));
  if(p&&v('energy-kcal_100g')==='')msg='Faltan datos en la ficha: complétalos con la etiqueta.';
  go({v:'prod',code,msg,d:{name:[p?.product_name_es||p?.product_name,p?.brands?.split(',')[0]].filter(Boolean).join(', '),g:String(+p?.serving_quantity||100),kcal:v('energy-kcal_100g'),p:v('proteins_100g'),c:v('carbohydrates_100g'),f:v('fat_100g')}});render()}
function scan(){return[back('Volver')+'<h1>Código de barras</h1>',`<video id="cvid" playsinline muted autoplay style="width:100%;border-radius:12px;background:#000;aspect-ratio:4/3;object-fit:cover"></video><p id="cst" role="status">Abriendo la cámara…</p>
  <div class="card">${field('code','O escribe el número',S.f.d.code,'numeric')}<p><button data-a="ccode">Buscar</button></p></div>`]}
function openProd(x){go({v:'prod',id:x.id,code:x.code,d:{name:x.name,g:String(x.last||100),kcal:String(x.kcal),p:String(x.p),c:String(x.c??''),f:String(x.f??'')}})}

// ---------- recetario
async function importar(file){try{const E=Object.entries(JSON.parse(await file.text()));
    if(!E.length||!E.every(([k,v])=>/^food\/[\w-]+$/.test(k)&&v&&typeof v.name==='string'&&COLS.every(c=>Number.isFinite(v[c]))))throw 0;
    for(const[k,v]of E){const id=k.slice(5);put('food',id,{...v,used:raw.food[id]?.used})}toast(`✓ ${E.length} platos cargados`)}
  catch{toast('Ese archivo no es un recetario válido.')}render()}

const A={
 cday(v){const d=shift(date(),+v);S.cd=d>=today()?null:d;S.del=null},
 cgoback(){const F=S.f;go(F&&['prod','scan','quick','dish'].includes(F.v)?{v:'add',qty:1}:null)},
 cgoadd(){go({v:'add',qty:1})},cgoscan(){go({v:'scan',d:{}})},cgoquick(){go({v:'quick',d:{}})},
 cgodish(v){const x=v&&raw.food[v];go({v:'dish',id:v||null,d:x?{name:x.name,n:String(x.n||1),ing:(x.ing||[]).map(i=>({...i})),kcal:String(x.kcal),p:String(x.p),c:String(x.c),f:String(x.f)}:{name:'',n:'1',ing:[]}})},
 cgogoal(){const g=nutri();go({v:'goal',d:{kcal:g.kcal||'',p:g.p||''}})},
 cgoprod(v){openProd(findFood(v))},
 cedit(){S.f.edit=!S.f.edit;S.del=null},
 cfdel(){const i=S.f.id;if(S.del!==i)return S.del=i;S.del=null;put('food',i,null);go({v:'add',qty:1})},
 cpick(v){const x=findFood(v);addLog(x,S.f.qty);go(null)},
 ccat(v){S.f.cat=v},cqty(v){S.f.qty=+v},
 cdel(v){if(S.del!==v)return S.del=v;S.del=null;put('log',v,null)},
 cpadd(){const F=S.f,d=F.d,g=N(d.g);if(!d.name.trim()||num(d.kcal)==null||num(d.p)==null||!g){F.msg='Faltan el nombre, las calorías, la proteína o los gramos.';scrollTo(0,0);return}
  const usda=F.id?.startsWith('usda'),x={name:d.name.trim(),unit:'g',kcal:N(d.kcal),p:N(d.p),c:N(d.c),f:N(d.f),...(F.code?{code:F.code}:{}),src:F.code?'off':'propio'};
  const id=usda?F.id:F.id||uid();if(!usda)put('food',id,{...raw.food[id],...x});addLog(usda?{...findFood(id),...x}:{id,...x},g);go(null)},
 cing(v){const x=findFood(v);S.f.d.ing.push({name:x.name,g:'100',kcal:x.kcal,p:x.p,c:x.c,f:x.f});S.f.iq=''},
 cingdel(v){S.f.d.ing.splice(+v,1)},
 cdsave(){const F=S.f,d=F.d,o=dishTotals(d);F.err=!d.name.trim()?'Ponle nombre.':!(N(d.n)>0)?'Pon cuántas raciones salen.':!o.kcal?'Faltan ingredientes o las calorías.':'';if(F.err)return;
  const id=F.id||uid();put('food',id,{...raw.food[id],name:d.name.trim(),unit:'r',...o,n:N(d.n),ing:d.ing,src:raw.food[id]?.src||'propio',used:Date.now()});toast('✓ Plato guardado');go({v:'add',qty:1})},
 cqadd(){const d=S.f.d;S.f.err=!d.name?.trim()?'Escribe qué has comido.':num(d.kcal)==null?'Pon las calorías, aunque sean aproximadas.':'';if(S.f.err)return;addLog({name:d.name.trim(),unit:'r',kcal:N(d.kcal),p:N(d.p),c:0,f:0},1);go(null)},
 cgsave(){const d=S.f.d,k=Math.round(N(d.kcal)),p=Math.round(N(d.p));S.f.err=k<1000||k>6000?'Las calorías deben estar entre 1000 y 6000.':p<30||p>400?'La proteína debe estar entre 30 y 400 g.':'';if(S.f.err)return;put('state','nutri',{kcal:k,p,adj:today()});go(null)},
 cadj(v){const g=nutri();put('state','nutri',{...g,kcal:g.kcal+ +v,adj:today()})},
 cbody(){const w=num(document.getElementById('c-bw').value),c=num(document.getElementById('c-bc').value),d=date();
  if((w!=null&&(w<30||w>300))||(c!=null&&(c<40||c>200)))return toast('Revisa las medidas.');put('body',d,w||c?{...(w?{w}:{}),...(c?{waist:c}:{})}:null);toast('✓ Medidas guardadas')},
 ccode(){const c=(S.f.d.code||'').replace(/\D/g,'');if(c.length<8)return toast('El número tiene al menos 8 cifras.');lookup(c)}
};
const $=id=>document.getElementById(id);
return{A,importar,
  view(){return({add,prod,dish,quick,goal:goals,scan})[S.f?.v]?.()??dia()},
  after(){if(S.tab==='com'&&S.f?.v==='scan')camera();else stop()},
  input(t){const F=S.f;
    if(t.dataset.cq!==undefined){F.q=t.value;$('cres').innerHTML=results()}
    else if(t.dataset.ciq!==undefined){F.iq=t.value;$('cing').innerHTML=ingList()}
    else if(t.dataset.cg!==undefined){F.d.ing[t.dataset.cg].g=t.value;$('cprev').innerHTML=prevDish()}
    else if(t.dataset.cf&&F?.d){F.d[t.dataset.cf]=t.value;
      if(F.v==='dish')$('cprev').innerHTML=prevDish();
      if(F.v==='prod'){const o=per({unit:'g',kcal:N(F.d.kcal),p:N(F.d.p),c:0,f:0},N(F.d.g));$('cprev').innerHTML=`<b>${r0(o.kcal)} kcal · ${r0(o.p)} g de proteína</b>`}}},
  change(t){if(t.id==='cimp'&&t.files[0])importar(t.files[0])}
};
}
