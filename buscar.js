// Buscador único (ejercicios, recetas y alimentos) y arranque en lo que toca.
window.Buscar=({esc,llano,ejercicios,comida,ultima,verProgreso,verTecnica,verComida})=>{
  const LUPA='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>';
  let caja=null,lista=[],que='';
  const fila=(t,i,titulo,sub,lado='')=>`<button class="it" data-bi="${t}:${i}"><b>${esc(titulo)}</b><span class="r">${lado}</span><span>${esc(sub)}</span></button>`;
  function pintar(){const q=llano(que.trim()),palabras=q.split(/\s+/).filter(Boolean);
    const E=ejercicios().filter(e=>palabras.every(w=>llano(e.name).includes(w))),F=(palabras.length?comida(que):[]).filter(x=>{const n=llano(x.name).split(/[^a-z0-9]+/);return palabras.every(w=>n.some(t=>t.startsWith(w)))}),R=F.filter(x=>x.txt),C=F.filter(x=>!x.txt);
    lista={e:E.slice(0,palabras.length?8:6),r:R.slice(0,8),a:C.slice(0,10)};
    const grupo=(titulo,h)=>h?`<h3>${titulo}</h3><div class="list">${h}</div>`:'';
    caja.querySelector('#b-res').innerHTML=(grupo(palabras.length?'Ejercicios':'Tus ejercicios',lista.e.map((e,i)=>`<div class="b-ej">${fila('e',i,e.name,ultima(e)||'Sin registros todavía')}<button class="b-como" data-bi="t:${i}" aria-label="Cómo se hace ${esc(e.name)}">▶</button></div>`).join(''))
      +grupo('Recetas',lista.r.map((x,i)=>fila('r',i,x.name,'Ver ingredientes y preparación',`${Math.round(x.kcal)} kcal`)).join(''))
      +grupo('Alimentos y platos',lista.a.map((x,i)=>fila('a',i,x.name,x.unit==='g'?'Por 100 g':'Una ración',`${Math.round(x.kcal)} kcal`)).join('')))
      ||'<p class="dim">No he encontrado nada con ese nombre.</p>';
    if(!palabras.length)caja.querySelector('#b-res').insertAdjacentHTML('beforeend','<p class="dim">Escribe para buscar también recetas y alimentos.</p>')}
  function cerrar(){caja?.remove();caja=null;document.body.classList.remove('buscando')}
  function abrir(){cerrar();que='';caja=document.createElement('div');caja.id='buscar';caja.setAttribute('role','dialog');caja.setAttribute('aria-modal','true');caja.setAttribute('aria-label','Buscar');
    caja.innerHTML=`<div class="w"><div class="b-barra"><input id="b-q" autocomplete="off" enterkeyhint="search" aria-label="Buscar ejercicios, recetas y alimentos" placeholder="Ejercicio, receta o alimento"><button data-bi="x:0" class="link">Cerrar</button></div><div id="b-res"></div></div>`;
    document.body.append(caja);document.body.classList.add('buscando');pintar();
    caja.addEventListener('input',ev=>{que=ev.target.value;pintar()});
    caja.addEventListener('click',ev=>{const b=ev.target.closest('[data-bi]');if(!b)return;ev.stopPropagation();const[t,i]=b.dataset.bi.split(':');
      if(t==='x')return cerrar();if(t==='t')return verTecnica(lista.e[i]);
      const x=lista[t][i];cerrar();t==='e'?verProgreso(x):verComida(x)});
    caja.querySelector('#b-q').focus()}
  // el botón de la lupa, junto al título de cada pestaña
  function boton(tab){const w=document.querySelector('#app header .w');if(!w||!['hoy','com','prog','rut'].includes(tab)||w.querySelector('[data-a=cgoback],[data-a=back]'))return;
    let top=w.querySelector('.top');if(!top){const h=w.querySelector(':scope>h1');if(!h)return;top=document.createElement('div');top.className='top';h.before(top);top.append(h)}
    const b=document.createElement('button');b.className='icono b-lupa';b.setAttribute('aria-label','Buscar');b.innerHTML=LUPA;b.onclick=abrir;
    const fila=top.querySelector('.row');if(fila)fila.append(b);else{const r=document.createElement('span');r.className='row';r.append(...[...top.children].slice(1),b);top.append(r)}}
  return{boton,cerrar,abrir}};

// Qué pestaña toca al abrir. Cuenta solo las sesiones apuntadas en directo para saber a qué hora entrena.
window.queToca=({enCurso,apuntaComida,entrenoHoy,sesiones,ahora})=>{
  if(enCurso||!apuntaComida)return'hoy';
  if(!entrenoHoy||entrenoHoy.hecho)return'com';
  const horas=sesiones.filter(s=>{if(!s.ts||s.src==='reloj')return false;const d=new Date(s.ts);return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')===s.date})
    .slice(-12).map(s=>{const d=new Date(s.ts);return d.getHours()*60+d.getMinutes()}).sort((a,b)=>a-b);
  if(horas.length<3)return'hoy';
  return ahora.getHours()*60+ahora.getMinutes()>horas[horas.length>>1]+150?'com':'hoy'};
