// «Cómo se hace»: figura animada con ritmo y músculo que trabaja, pasos y errores. Dibujo y textos propios.
window.Tecnica=function(c){
const{esc,M,clave,capa,musculos,MUS,silueta,sinTildes}=c;
// por movimiento: [al hacer fuerza, al volver, colócate, repetición, errores, la clave]
const T={
banca:['Empuja','Baja',['Ojos bajo la barra y pies firmes en el suelo.','Junta y baja las escápulas contra el banco.'],['Baja con control hasta el pecho medio.','Empuja hacia arriba y algo hacia la cara.'],['Rebotar en el pecho.','Abrir los codos a 90 grados.'],'Empuja como si quisieras hundirte en el banco.'],
inclinado:['Empuja','Baja',['Banco a 30 grados.','Escápulas juntas y apoyadas.'],['Baja hasta la altura de la clavícula.','Sube sin chocar arriba.'],['Inclinar demasiado el banco.','Despegar la espalda.'],'Codos algo metidos, a unos 45 grados.'],
militar:['Empuja','Baja',['Agarre algo más ancho que los hombros.','Glúteo y abdomen apretados.'],['Sube en línea recta apartando un poco la cabeza.','Al pasar la frente, mete la cabeza bajo la barra.'],['Arquear la zona lumbar.','Empujar con las piernas.'],'Antebrazos verticales todo el camino.'],
aperturas:['Junta','Abre',['Respaldo ajustado: manos a la altura del pecho.','Pecho alto y hombros atrás.'],['Junta las manos por delante sin estirar del todo los codos.','Abre hasta notar el estiramiento, sin más.'],['Abrir más de lo cómodo.','Doblar y estirar los codos.'],'Imagina que abrazas un árbol.'],
fondos:['Sube','Baja',['Brazos estirados y hombros lejos de las orejas.','Cuerpo algo inclinado hacia delante.'],['Baja hasta que el codo quede cerca de 90 grados.','Empuja hasta casi bloquear.'],['Encoger los hombros.','Bajar de golpe.'],'Si el hombro pincha, baja menos.'],
jalon:['Tira','Vuelve',['Muslos bien sujetos bajo el rodillo.','Pecho arriba y ligera inclinación atrás.'],['Baja los codos hacia las costillas.','Sube despacio hasta estirar los brazos.'],['Balancear el tronco.','Tirar detrás de la nuca.'],'Tira con los codos, no con las manos.'],
remo:['Tira','Vuelve',['Pies apoyados y rodillas algo dobladas.','Espalda larga, sin redondear.'],['Lleva las manos al ombligo juntando las escápulas.','Estira los brazos dejando que avancen los hombros.'],['Echarte atrás para mover más peso.','Encoger el cuello.'],'Aguanta un segundo con la espalda apretada.'],
remo1:['Tira','Vuelve',['Una mano apoyada y espalda plana.','Cadera y hombros mirando al suelo.'],['Sube el codo pegado al costado.','Baja hasta estirar sin girar el tronco.'],['Rotar el pecho para subir más.','Tirar con el bíceps.'],'Codo hacia el bolsillo del pantalón.'],
curl:['Sube','Baja',['De pie, codos pegados a los costados.','Muñecas rectas.'],['Flexiona sin mover el codo.','Baja del todo en dos segundos.'],['Balancear la cadera.','Adelantar los codos.'],'La bajada construye tanto como la subida.'],
triceps:['Estira','Vuelve',['Codos pegados al cuerpo.','Tronco algo inclinado y firme.'],['Estira hasta abajo y aprieta.','Sube hasta que el antebrazo pase la horizontal.'],['Separar los codos.','Cargar con el peso del cuerpo.'],'Solo se mueve el antebrazo.'],
copa:['Estira','Baja',['Codos apuntando al techo o al frente.','Abdomen firme.'],['Baja por detrás de la cabeza hasta estirar el tríceps.','Estira sin mover el codo.'],['Abrir los codos.','Arquear la espalda.'],'Busca el estiramiento abajo.'],
rumano:['Sube','Baja',['Pies a la anchura de la cadera.','Barra pegada a los muslos.'],['Lleva la cadera atrás con las rodillas casi fijas.','Sube empujando la cadera al frente.'],['Redondear la espalda.','Convertirlo en sentadilla.'],'La barra roza las piernas todo el recorrido.'],
prensa:['Empuja','Baja',['Espalda y glúteo pegados al respaldo.','Pies a media plataforma.'],['Baja hasta donde no se despegue la cadera.','Empuja sin bloquear las rodillas.'],['Juntar las rodillas.','Acortar tanto que no trabaje.'],'Empuja con todo el pie.'],
sentadilla:['Sube','Baja',['Barra apoyada en la parte alta de la espalda.','Pies algo más abiertos que la cadera.'],['Coge aire y baja entre las piernas.','Sube empujando el suelo, pecho alto.'],['Levantar los talones.','Meter las rodillas hacia dentro.'],'Rodillas en la dirección de las puntas.'],
femoral:['Dobla','Estira',['Eje de la máquina a la altura de la rodilla.','Rodillo justo sobre el talón.'],['Lleva los talones hacia el glúteo.','Vuelve despacio sin soltar el peso.'],['Levantar la cadera.','Dar tirones.'],'Punta del pie hacia ti.'],
cuadriceps:['Estira','Baja',['Rodilla alineada con el eje de la máquina.','Espalda apoyada y manos en las asas.'],['Estira y aprieta un segundo arriba.','Baja sin que las placas se toquen.'],['Dar patadas.','Despegar la cadera.'],'Controla los dos últimos dedos de bajada.'],
hip:['Sube','Baja',['Escápulas apoyadas en el banco.','Pies cerca del glúteo.'],['Sube la cadera hasta alinear rodillas y hombros.','Baja sin descansar en el suelo.'],['Arquear la lumbar arriba.','Empujar con las puntas.'],'Barbilla al pecho y aprieta el glúteo.'],
gemelo:['Sube','Baja',['Punta del pie en el borde.','Rodillas estiradas, sin bloquear.'],['Sube lo más alto que puedas.','Baja hasta estirar el talón.'],['Rebotar.','Recorrido corto.'],'Para un segundo abajo y otro arriba.'],
lateral:['Sube','Baja',['Mancuernas a los lados, codos algo doblados.','Tronco quieto.'],['Sube hasta la altura del hombro.','Baja frenando.'],['Impulsarte con la cadera.','Encoger el cuello.'],'Lleva los codos lejos, no las manos arriba.'],
posterior:['Abre','Vuelve',['Tronco inclinado y espalda plana.','Codos ligeramente doblados.'],['Abre los brazos hacia los lados.','Vuelve sin dejar caer.'],['Levantar el tronco.','Usar demasiado peso.'],'Poco peso y movimiento limpio.'],
abduccion:['Abre','Vuelve',['Agárrate y mantén la cadera nivelada.','Peso en la pierna de apoyo.'],['Separa la pierna hacia el lado.','Vuelve sin apoyar.'],['Inclinar el tronco.','Girar la punta hacia fuera.'],'El talón guía el movimiento.'],
abdsentado:['Abre','Vuelve',['Espalda apoyada y manos en las empuñaduras.','Acolchados por fuera de las rodillas.'],['Separa las rodillas y aguanta un segundo.','Vuelve despacio.'],['Dar tirones.','Dejar que las placas golpeen.'],'Empuja igual con las dos piernas.'],
rotacion:['Gira','Vuelve',['Codo pegado al costado, a 90 grados.','Una toalla bajo el codo ayuda.'],['Gira el antebrazo hacia fuera.','Vuelve muy despacio.'],['Separar el codo.','Mover el tronco.'],'Ligero: es un ejercicio de cuidado.'],
pallof:['Estira','Recoge',['De lado a la polea, manos al pecho.','Pies firmes y abdomen apretado.'],['Estira los brazos al frente sin girar.','Vuelve al pecho.'],['Girar el tronco.','Echar la cadera a un lado.'],'Que la polea no te mueva.'],
lumbar:['Sube','Baja',['Apoyo bajo la cadera, no en el abdomen.','Brazos cruzados.'],['Sube hasta alinear el cuerpo.','Baja con la espalda larga.'],['Pasarte arriba.','Subir de un impulso.'],'Aprieta el glúteo para subir.'],
bicho:['Alarga','Recoge',['Boca arriba, rodillas y cadera a 90 grados.','Lumbar pegada al suelo.'],['Alarga brazo y pierna contrarios.','Recoge y cambia de lado.'],['Despegar la lumbar.','Ir rápido.'],'Suelta el aire mientras alargas.'],
perro:['Alarga','Recoge',['A cuatro apoyos, manos bajo los hombros.','Espalda plana.'],['Estira brazo y pierna contrarios.','Aguanta y vuelve sin tocar.'],['Abrir la cadera.','Arquear la espalda.'],'Como si llevaras un vaso en la espalda.'],
plancha:['Aguanta','Aguanta',['Codos bajo los hombros.','Pies juntos o a la anchura de la cadera.'],['Mantén una línea de cabeza a talones.','Respira sin soltar el abdomen.'],['Dejar caer la cadera.','Contener la respiración.'],'Aprieta glúteo y empuja el suelo.']};
// los que bajan primero, y los nombres que comparten dibujo pero no explicación
const BAJA_PRIMERO=['banca','inclinado','fondos','rumano','sentadilla'],OTRO=/pullover|face pull|zancada|dominada|plancha lateral|^peso muerto(?!.*rumano)/;
const ZONA={torso:['pec','pecs','dorsal','esp','trap','lum','abd','obl','serr'],hombro:['hf','hl','hp','man'],brazo:['bi','tri'],antebrazo:['ant'],cadera:['glu','glm','adu'],muslo:['cua','fem','adu'],pierna:['gem','sol','tib']};
const f=n=>Math.round(n*10)/10;
// un miembro con volumen: dos círculos unidos, más ancho en el origen
function hueso(a,b,r1,r2,col){const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,x=-dy/d,y=dx/d,p=(q,r,s)=>`${f(q[0]+x*r*s)} ${f(q[1]+y*r*s)}`;
  return`<path fill="${col}" d="M${p(a,r1,1)}L${p(b,r2,1)}A${r2} ${r2} 0 0 0 ${p(b,r2,-1)}L${p(a,r1,-1)}A${r1} ${r1} 0 0 0 ${p(a,r1,1)}Z"/>`}
const bola=(p,r,col,extra='')=>`<circle cx="${f(p[0])}" cy="${f(p[1])}" r="${r}" fill="${col}" ${extra}/>`;
const puntos=s=>s.split(' ').map(x=>x.split(',').map(Number));
function figura(m,A,B,t,tono){const mez=(a,b)=>a.map((p,i)=>[p[0]+(b[i][0]-p[0])*t,p[1]+(b[i][1]-p[1])*t]),Q=mez(A,B),[cab,hom,cod,man,cad,rod,pie]=Q;
  const piel='#8d919c',lejos='#474a54',col=z=>tono[z]===1?'#d8ff1f':tono[z]?'#93ad22':piel,hierro='#e8e9ee';
  const brazo=(h,co,ma,cerca)=>hueso(h,co,8,5.5,cerca?col('brazo'):lejos)+hueso(co,ma,5.5,3.5,cerca?col('antebrazo'):lejos)+bola(ma,4.5,cerca?piel:lejos);
  const pierna=(h,r,p,cerca)=>hueso(h,r,11.5,7,cerca?col('muslo'):lejos)+hueso(r,p,7,4.5,cerca?col('pierna'):lejos)+bola(p,5.5,cerca?piel:lejos);
  const esp=p=>[200-p[0],p[1]];let g=(m.fondo||'').replace(/#5a6890/g,'#3c3f49'),detras='',delante='';
  // recorrido del punto que más se mueve
  let k=1,max=0;for(let i=1;i<7;i++){const d=Math.hypot(B[i][0]-A[i][0],B[i][1]-A[i][1]);if(d>max){max=d;k=i}}
  if(max>8)g+=`<path d="M${A[k][0]} ${A[k][1]}L${B[k][0]} ${B[k][1]}" stroke="#d8ff1f" stroke-width="2.5" stroke-dasharray="1 7" stroke-linecap="round" opacity=".8"/>`+bola(B[k],3.5,'#d8ff1f');
  if(m.w?.startsWith('cable:')){const o=m.w.slice(6).split(',').map(Number);g+=`<path d="M${o[0]} ${o[1]}L${f(man[0])} ${f(man[1])}" stroke="#9a9eaa" stroke-width="2"/>`+bola(o,6,'#9a9eaa')}
  if(m.dos){const D=puntos(m.dos),E=m.dosb?puntos(m.dosb):D,[r2,p2]=mez(D,E);detras+=pierna(cad,r2,p2,false)}
  if(m.frente){detras+=brazo(esp(hom),esp(cod),esp(man),true)+pierna(esp(cad),esp(rod),esp(pie),true)}
  else{const s=p=>[p[0]+8,p[1]-4];detras+=(m.dos?'':pierna(s(cad),s(rod),s(pie),false))+brazo(s(hom),s(cod),s(man),false)}
  g+=detras;
  if(m.frente)g+=hueso(esp(cad),cad,11,11,col('cadera'))+hueso(esp(hom),hom,10,10,col('torso'));
  g+=hueso(hom,cab,6,6,piel)+hueso(cad,hom,11,15,col('torso'))+bola(cad,12,col('cadera'))+bola(cab,12.5,piel);
  g+=pierna(cad,rod,pie,true)+bola(hom,9,col('hombro'))+brazo(hom,cod,man,true);
  const manc=p=>`<g transform="translate(${f(p[0])} ${f(p[1])})"><rect x="-12" y="-3" width="24" height="6" rx="3" fill="${hierro}"/><rect x="-14" y="-9" width="7" height="18" rx="3" fill="${hierro}"/><rect x="7" y="-9" width="7" height="18" rx="3" fill="${hierro}"/></g>`;
  if(m.w==='barra')delante+=bola(man,18,'#0000','stroke="#e8e9ee" stroke-width="7" opacity=".92"')+bola(man,4.5,hierro);
  else if(m.w==='manc')delante+=manc(man)+(m.frente?manc(esp(man)):'');
  else if(m.w?.startsWith('cable:'))delante+=bola(man,6,hierro);
  else if(m.w==='cadera')delante+=bola([cad[0],cad[1]-16],16,'#0000','stroke="#e8e9ee" stroke-width="7"');
  if(m.peso!=null)delante+=bola(Q[m.peso],9,hierro)+(m.frente&&m.peso!==0?bola(esp(Q[m.peso]),9,hierro):'');
  if(m.placa)delante+=`<path d="M${f(pie[0]-13)} ${f(pie[1]-19)}L${f(pie[0]+13)} ${f(pie[1]+19)}" stroke="${hierro}" stroke-width="8" stroke-linecap="round"/>`;
  return g+delante}
function fases(k){const t=T[k],aguanta={dur:.6,de:1,a:1,n:'Aprieta',r:''};
  if(k==='plancha')return[{dur:2.5,de:0,a:1,n:'Aguanta',r:'Coge aire'},{dur:2.5,de:1,a:0,n:'Aguanta',r:'Suelta el aire'}];
  const fuerza={dur:1.2,n:t?.[0]||'Haz fuerza',r:'Suelta el aire'},vuelta={dur:2.2,n:t?.[1]||'Vuelve',r:'Coge aire'};
  return BAJA_PRIMERO.includes(k)?[{...vuelta,de:0,a:1},{...aguanta,n:'Pausa'},{...fuerza,de:1,a:0}]:[{...fuerza,de:0,a:1},aguanta,{...vuelta,de:1,a:0}]}
// ---------- la pantalla
let V=null;
function pinta(){const{m,A,B,F,total,tono}=V;let t=V.t,i=0;while(i<F.length-1&&t>=F[i].dur)t-=F[i++].dur;const x=F[i],u=Math.min(1,t/x.dur),s=u*u*(3-2*u),pos=x.de+(x.a-x.de)*s;
  V.el.innerHTML=figura(m,A,B,pos,tono);V.fase.textContent=x.n;V.aire.textContent=x.r;V.rango.value=Math.round(V.t/total*1000)}
function marcha(ahora){if(!V||!V.el.isConnected){V=null;return}const dt=Math.min(.1,(ahora-(V.antes||ahora))/1000);V.antes=ahora;if(V.anda){V.t=(V.t+dt*V.vel)%V.total;pinta()}requestAnimationFrame(marcha)}
const botones=()=>{const b=document.querySelector('#como [data-a=tplay]'),l=document.querySelector('#como [data-a=tlento]');if(b)b.textContent=V.anda?'Pausa':'Ver';if(l)l.setAttribute('aria-pressed',V.vel<1)};
document.addEventListener('input',ev=>{if(ev.target.id==='tec-t'&&V){V.anda=false;V.t=+ev.target.value/1000*V.total*.9999;pinta();botones()}});
function como(ex,guia,ultima){const n=sinTildes(ex.name),k=clave(ex.name),m=M[k],t=OTRO.test(n)?null:T[k],mus=musculos(ex.name),
    tono=Object.fromEntries(Object.entries(ZONA).map(([z,L])=>[z,Math.max(0,...L.map(x=>mus[x]||0))])),
    pri=Object.keys(mus).filter(x=>mus[x]===1),sec=Object.keys(mus).filter(x=>mus[x]<1),lista=L=>L.map(x=>MUS[x]).join(', '),
    ol=L=>`<ol>${L.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>`,[,paso,mal,rod,hom]=guia||[];
  const escena=m?`<div class="tec-escena"><div class="tec-ritmo" aria-live="off"><b id="tec-fase"></b><span id="tec-aire"></span></div><svg class="muneco" viewBox="0 -24 200 232" role="img" aria-label="Animación de ${esc(ex.name)}"></svg>
    <input id="tec-t" type="range" min="0" max="1000" aria-label="Mover la animación a mano"><div class="tec-mandos"><button data-a="tplay">Pausa</button><button data-a="tlento" aria-pressed="false">A cámara lenta</button></div></div>`:'';
  capa('como',`<button class="x" data-a="xcierra" data-v="como" aria-label="Cerrar">✕</button><h2 class="grande">${esc(ex.name)}</h2>${ultima?`<p class="tec-ultima">${esc(ultima)}</p>`:''}${escena}
  <div class="texto">${t?`<p class="tec-clave">${esc(t[5])}</p><h3>Colócate</h3>${ol(t[2])}<h3>Cada repetición</h3>${ol(t[3])}<h3>Evita</h3><ul class="tec-mal">${t[4].map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:paso?`<h3>Cómo hacerlo</h3><p>${paso}</p><h3>Evita</h3><ul class="tec-mal"><li>${mal}</li></ul>`:''}
  ${rod||hom?`<div class="tec-ojo">${rod?`<p><b>Si es la rodilla:</b> ${rod}</p>`:''}${hom?`<p><b>Si es el hombro:</b> ${hom}</p>`:''}</div>`:''}
  ${pri.length?`<h3>Qué trabaja</h3><div class="cuerpos">${silueta('d',mus)}${silueta('e',mus)}</div><p><span class="tec-punto"></span>${lista(pri)}</p>${sec.length?`<p><span class="tec-punto sec"></span>${lista(sec)}</p>`:''}`:''}</div>`);
  if(!m)return;const d=document.getElementById('como'),quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,F=fases(k);
  V={m,A:puntos(m.a),B:puntos(m.b),F,total:F.reduce((s,x)=>s+x.dur,0),tono,t:quieto?F[0].dur/2:0,anda:!quieto,vel:1,el:d.querySelector('.muneco'),fase:d.querySelector('#tec-fase'),aire:d.querySelector('#tec-aire'),rango:d.querySelector('#tec-t')};
  pinta();botones();requestAnimationFrame(marcha)}
const A={tplay(){if(!V)return;V.anda=!V.anda;V.antes=0;botones()},tlento(){if(!V)return;V.vel=V.vel<1?1:.4;botones()}};
return{como,A,claves:Object.keys(T)}};
