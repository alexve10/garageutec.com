/* =====================================================================
   UTEC Garage · datos y componentes compartidos
   Edita aquí: horario, equipos, componentes, proyectos y preguntas.
   ===================================================================== */
const HORARIO_CONFIRMADO=false; // pon true cuando completes HORARIO con el horario real
const HORARIO={1:[8,20],2:[8,20],3:[8,20],4:[8,20],5:[8,20],6:[9,13],0:null};
const DIAS=['Domingo','Lunes','Martes','Miércoles','Jueves','Viernes','Sábado'];
const RESERVA_URL='https://affluences.com/en/sites/makerspaces-utec';

const TC={'Electrónica':'','Máquinas de Poder':'t-poder','Prototipado':'t-prototipado','Corte':'t-corte'};
const LV={b:'Básico',m:'Intermedio',a:'Avanzado'};
const EQ=[
{id:'soldadura',n:'Estación de Soldadura',c:'Electrónica',img:'EstacionSoldadura',b:'Baku',m:'601D',d:'Herramienta para realizar trabajos de reparación y ensamblaje de circuitos electrónicos.',lv:'m',mod:'Módulo de Soldadura',epp:['Lentes de seguridad'],tips:['Deja el cautín en su soporte cuando no lo uses.','Apaga la estación al terminar.','Trabaja con buena ventilación.']},
{id:'fuente',n:'Fuente de Alimentación',c:'Electrónica',img:'FuenteAlimentacion',b:'Zifconn',m:'HY3005F',d:'Equipo para suministrar voltaje y corriente estables en pruebas y prototipos electrónicos.',lv:'b',mod:'Inducción general',epp:[],tips:['Revisa la polaridad antes de conectar.','Limita la corriente antes de encender tu circuito.']},
{id:'generador',n:'Generador de Funciones',c:'Electrónica',img:'GeneradorFunciones',b:'Siglent',m:'SDG1025',d:'Genera señales eléctricas de diferentes formas para el análisis de circuitos de prueba.',lv:'b',mod:'Inducción general',epp:[],tips:['Empieza con amplitud baja y súbela de a poco.']},
{id:'multimetro',n:'Multímetro Digital',c:'Electrónica',img:'Multimetro',b:'Prasek',m:'PR-75',d:'Dispositivo de medición para voltaje, corriente y resistencia en circuitos eléctricos.',lv:'b',mod:'Inducción general',epp:[],tips:['Elige la función y la entrada correctas antes de medir.']},
{id:'taladro-inal',n:'Taladro Inalámbrico',c:'Máquinas de Poder',img:'TaladroInalambrico',b:'Makita',m:'HP457 DWE',d:'Taladro portátil ideal para trabajos de montaje, perforación y prototipado.',lv:'m',mod:'Módulo de Perforado y fresado',epp:['Lentes de seguridad','Guantes (según tarea)'],tips:['Sujeta la pieza antes de perforar.','Usa ambas manos al operar.']},
{id:'taladro-banco',n:'Taladro de Banco',c:'Máquinas de Poder',img:'TaladroBanco',b:'Kaili',m:'TB4120L',d:'Taladro fijo de precisión para perforaciones en diversos materiales.',lv:'m',mod:'Módulo de Perforado y fresado',epp:['Lentes de seguridad','Cabello recogido, sin ropa suelta'],tips:['Sujeta la pieza con prensa o mordaza.','Retira la llave del mandril antes de encender.']},
{id:'fresador',n:'Taladro Fresador',c:'Máquinas de Poder',img:null,b:'Makita',m:'RT0700C',d:'Máquina para realizar perforaciones, cortes precisos y fresado de piezas.',lv:'a',mod:'Módulo de Perforado y fresado',epp:['Lentes de seguridad','Protección auditiva'],tips:['Pide supervisión del responsable la primera vez.']},
{id:'sierra-cinta-mesa',n:'Sierra Cinta de Mesa',c:'Corte',img:'SierraCintaMesa',b:'Makita',m:'LB1200F',d:'Sierra de banda ideal para cortes limpios en madera y metal.',lv:'a',mod:'Módulo de Corte',epp:['Lentes de seguridad','Protección auditiva'],tips:['Mantén las manos lejos de la línea de corte.','Pide supervisión del responsable.']},
{id:'sierra-cinta',n:"Sierra Cinta 4.5''",c:'Corte',img:'SierraCinta',b:'Maraga',m:'SC250',d:'Sierra robusta para corte continuo en diferentes materiales.',lv:'a',mod:'Módulo de Corte',epp:['Lentes de seguridad','Guantes (según material)'],tips:['Asegura bien la pieza antes de cortar.']},
{id:'esmeril',n:'Esmeril de Banco',c:'Máquinas de Poder',img:'EsmerilBanco',b:'Makita',m:'GB602',d:'Máquina para desbastar, cortar, afilar y pulir una variedad de materiales.',lv:'m',mod:'Módulo de Desbaste y acabado',epp:['Lentes o escudo facial','Protección auditiva'],tips:['Revisa el estado del disco antes de usar.','Párate a un costado al encender.']},
{id:'dremel',n:'Multipropósito Dremel',c:'Prototipado',img:'Dremel',b:'Dremel',m:'4000',d:'Herramienta rotativa usada para diversas tareas como cortes, pulido, esmerilar y lijar.',lv:'b',mod:'Módulo de Desbaste y acabado',epp:['Lentes de seguridad'],tips:['Usa el accesorio correcto para cada material.']},
{id:'dremel-sierra',n:'Sierra Multiuso Dremel',c:'Prototipado',img:'SierraDremel',b:'Dremel',m:'9050',d:'Diseñada para cortes rápidos en madera, PVC y metal ligero.',lv:'m',mod:'Módulo de Corte',epp:['Lentes de seguridad','Guantes (según tarea)'],tips:['Sujeta la pieza y deja que la herramienta corte sin forzarla.']},
{id:'amoladora',n:'Amoladora',c:'Corte',img:null,b:'Bosch',m:'GWS 15-125 CIE',d:'Herramienta para corte y desbaste de piezas metálicas y de concreto.',lv:'a',mod:'Módulo de Corte',epp:['Escudo facial (obligatorio)','Guantes','Protección auditiva'],tips:['Nunca retires la guarda del disco.','Sujétala con ambas manos.']},
{id:'caladora',n:'Sierra Caladora',c:'Corte',img:'SierraCaladora',b:'Bosch',m:'GST 90 BE y GST 150 BCE',d:'Sierra eléctrica para realizar cortes rectos con alta precisión en madera, plástico y metal.',lv:'m',mod:'Módulo de Corte',epp:['Lentes de seguridad'],tips:['Sujeta la pieza y cuida el cable.']},
{id:'pistola-calor',n:'Pistola de Calor',c:'Prototipado',img:'PistolaCalor',b:'Bosch',m:'GHG 660',d:'Herramienta que genera aire caliente a altas temperaturas.',lv:'b',mod:'Consulta al responsable',epp:['Guantes resistentes al calor'],tips:['No apuntes a personas ni a materiales inflamables.','Déjala enfriar antes de guardarla.']},
{id:'impresora3d',n:'Impresora 3D',c:'Prototipado',img:'Impresora3D',b:'Ultimaker',m:'2+',d:'Dispositivo para imprimir objetos tridimensionales de forma gradual a partir de un diseño.',lv:'b',mod:'Inducción general',epp:[],tips:['Coordina con el responsable antes de imprimir.','No retires la pieza con la cama caliente.']}];
const CP=[
['Arduino UNO','Placas','Placa de desarrollo para prototipado rápido.'],['Arduino Nano','Placas','Placa de desarrollo para prototipado rápido.'],['Arduino Mega','Placas','Placa de desarrollo para prototipado rápido.'],['ESP32','Placas','Placa de desarrollo para prototipado rápido.'],['ESP32-CAM','Placas','Placa de desarrollo con cámara.'],['Raspberry Pi','Placas','Placa de desarrollo para prototipado rápido.'],
['Fotoresistencia LDR','Sensores','Utilizado para detectar luz.'],['Sensor de Temperatura LM35','Sensores','Módulo para medir temperatura.'],['Sensor Infrarrojo TCRT5000','Sensores','Detecta objetos y líneas usando luz infrarroja.'],['Sensor Infrarrojo CNY70','Sensores','Sensor reflexivo que detecta objetos cercanos.'],['Módulo DHT11','Sensores','Mide temperatura y humedad del aire.'],['Sensor de Gotas YL-83','Sensores','Detecta agua sobre la superficie.'],['Sensor de Gas MQ-9','Sensores','Detecta gas CO2.'],['Sensor de Gas MQ-4','Sensores','Detecta gas metano, gas natural y GLP.'],
['Motor DC','Actuadores','Motor de corriente continua.'],['Servomotor SG-90','Actuadores','Motor pequeño con control de ángulo preciso.'],['Servomotor MG90S','Actuadores','Motor pequeño con control de ángulo preciso.'],
['Resistencias','Capacitores y resistencias','Usada en circuitos de baja potencia.'],['Capacitores','Capacitores y resistencias','Para filtrado y almacenamiento de carga.']];
// Proyectos reales del Garage. Agrega los tuyos aquí (t=título, a=autor, c=categoría).
const GAL=[
{t:'Garage Impact Challenge',a:'Taller: lanzamiento del huevo del piso 2 al 1',c:'Talleres'},
{t:'Estrella navideña UTEC Garage',a:'Diseñada e impresa en 3D por el equipo del Garage',c:'Impresión 3D'}];
const FAQ=[
['Acceso','¿Qué es UTEC Garage?','UTEC Garage es el laboratorio de prototipado y manufactura de la Universidad de Ingeniería y Tecnología (UTEC), donde los estudiantes pueden diseñar, fabricar y probar sus proyectos innovadores.'],
['Acceso','¿Quiénes pueden usar el laboratorio?','El laboratorio está abierto principalmente para estudiantes y docentes de UTEC, aunque también se realizan actividades de vinculación con colegios, empresas y la comunidad.'],
['Acceso','¿Dónde queda?','UTEC Garage tiene dos espacios: Garage L107, en el 1er piso de la Fase 2, y Garage Sótano -1, en la Fase 1 (Jr. Medrano Silva 165, Barranco, Lima).'],
['Acceso','¿Puedo ir a estudiar o a una reunión?','No. UTEC Garage es un espacio para trabajos hands-on: no está permitido usarlo para estudiar temas teóricos, reuniones sociales o llamadas personales.'],
['Equipos','¿Qué tipo de equipos están disponibles?','Contamos con impresoras 3D, cortadoras láser, estaciones de soldadura, herramientas manuales, equipos de electrónica, y más recursos para apoyar proyectos multidisciplinarios. Mira el catálogo actualizado en la sección Equipos.'],
['Equipos','¿Necesito capacitación para usar las máquinas?','Sí. Para garantizar la seguridad, es obligatorio recibir una inducción antes de usar ciertas máquinas y herramientas especializadas.'],
['Equipos','¿Cómo apruebo la inducción de seguridad?','Lee primero la guía de Políticas de Seguridad y luego rinde la evaluación de inducción (aprobación con 70%, es decir 14 de 20). Puedes practicar en la sección de Seguridad.'],
['Equipos','¿Qué debo hacer cada vez que uso una máquina?','Avisa siempre al responsable que vas a usarla, usa tu EPP, ten tus módulos de seguridad aprobados y llena el formulario de uso de equipos (es uno solo para todos los equipos y está en Solicitudes).'],
['Equipos','Una máquina falla o se ve en mal estado, ¿qué hago?','No la uses y avísale al responsable. También puedes llenar el formulario de reporte de fallas en Solicitudes.'],
['Préstamos','¿Cómo pido componentes electrónicos?','Acércate a un responsable con tu carnet universitario vigente. No hay formulario. Los componentes se prestan para usarlos dentro de UTEC Garage.'],
['Préstamos','Soy docente, ¿cómo pido componentes o herramientas?','Envía un correo a garage@utec.edu.pe con el curso, la fecha, el horario de recogida y el horario de retorno. El docente queda a cargo del correcto uso y de cualquier incidente durante el préstamo fuera de UTEC Garage.'],
['Reservas','¿Cómo puedo reservar un espacio o herramienta?','Las reservas de mesas se realizan en Affluences. También puedes consultar al encargado del laboratorio para recibir apoyo con el proceso.'],
['Seguridad','¿Qué ropa y EPP debo llevar?','Ropa cerrada (sin shorts, tops, sandalias ni zapatos abiertos) y el EPP que te indique el encargado según la máquina: lentes, guantes, protección auditiva, etc. Si debes elevar la voz para hablar, necesitas protección auditiva.'],
['Seguridad','¿Puedo escuchar música?','Solo mientras estás sentado y siempre con audífonos. No camines usando audífonos o el celular.']];
const KB=[
[['qué es','que es'],'UTEC Garage es el laboratorio de prototipado y manufactura de UTEC. <a href="nosotros.html">Conócenos</a>'],
[['dónde','donde','ubic','piso','llegar','l107','sótano','sotano','fase'],'Tenemos dos espacios: <b>Garage L107</b> (1er piso, Fase 2) y <b>Garage Sótano -1</b> (Fase 1). <a href="nosotros.html#mapa">Ver ubicación</a>'],
[['fablab','fab lab','l105','manufactura','l101','otro lab','complementari'],'Para otros equipos mira los <a href="equipos.html#labs">labs complementarios</a>: FabLab (L105) y Laboratorio de Manufactura (L101).'],
[['hora','abierto','cierra','abre'],'Consulta el horario vigente escribiendo a garage@utec.edu.pe. Para mesas, mira la disponibilidad en <a href="'+RESERVA_URL+'" target="_blank">Affluences</a>.'],
[['reserv','mesa','espacio'],'Las mesas se reservan en <a href="'+RESERVA_URL+'" target="_blank">Affluences</a>. Antes debes aprobar la inducción de seguridad.'],
[['docente','profesor'],'Los docentes piden componentes o herramientas por correo a garage@utec.edu.pe, indicando curso, fecha y horarios de recogida y retorno. <a href="solicitudes.html?f=docente">Ver detalles</a>'],
[['présta','presta','pedir','arduino','componente','sacar','esp32','sensor'],'Acércate a un responsable con tu <b>carnet universitario vigente</b>. Los componentes se usan dentro de UTEC Garage. <a href="electronica.html">Arma tu lista</a>'],
[['inducc','evalu','examen','nota','aprobar'],'La inducción se aprueba con 70% (14/20). <a href="seguridad.html#practica">Practica aquí</a>'],
[['usar','máquina','maquina','formulario de uso'],'Antes de usar un equipo: avisa al responsable, usa tu EPP y ten tus módulos aprobados. Luego llena el formulario de uso de equipos. <a href="solicitudes.html?f=maquina">Ver QR y pasos</a>'],
[['módulo','modulo','certific','capacit'],'Hay módulos de Corte, Perforado y fresado, Desbaste y acabado, y Soldadura. <a href="seguridad.html#practica">Ver módulos</a>'],
[['epp','protección','proteccion','lentes','guantes','seguridad','ropa'],'Usa siempre el EPP que pide cada máquina. <a href="seguridad.html#epp">Ver guía de EPP</a>'],
[['3d','impres','stl'],'Tenemos una Ultimaker 2+. <a href="equipos.html#eq=impresora3d">Ver ficha</a>'],
[['sold','cautín','cautin'],'La estación Baku 601D requiere el módulo de Soldadura. <a href="equipos.html#eq=soldadura">Ver ficha</a>'],
[['láser','laser'],'La cortadora láser no aparece en el catálogo de equipos actual. Confirma disponibilidad escribiendo a garage@utec.edu.pe o consulta el FabLab (L105).'],
[['falla','malogr','roto','no funciona'],'Gracias por avisar. <a href="solicitudes.html?f=falla">Reporta la falla aquí</a> y no uses el equipo hasta que lo revisen.'],
[['contact','correo','email','escrib'],'Escríbenos a <a href="mailto:garage@utec.edu.pe">garage@utec.edu.pe</a> o usa el <a href="nosotros.html#contacto">formulario de contacto</a>.'],
[['música','musica','audífono'],'Puedes escuchar música solo sentado y con audífonos.'],
[['hola','buenas','hey'],'¡Hola! Pregúntame sobre préstamos, seguridad, equipos o reservas.'],
[['gracias'],'¡De nada! Nos vemos en el Garage.']];

const LABS=[
{n:'FabLab',l:'L105',d:'Fabricación digital y prototipado.',m:['Impresión 3D','Corte láser','Fresado CNC de precisión','Producción de circuitos','Cortadora de vinilo']},
{n:'Laboratorio de Manufactura',l:'L101',d:'Manufactura y mecanizado de piezas.',m:['Consulta al equipo qué máquinas hay disponibles']},
{n:'Labs de Mecatrónica y Electrónica',l:'L201 · L414 · L409',d:'Componentes y equipos especializados de electrónica.',m:['Componentes que no están en el Garage']}];
function labsHTML(){return LABS.map(x=>`<div class="lab"><span class="num">${x.l}</span><h3>${x.n}</h3><p>${x.d}</p><ul>${x.m.map(i=>`<li>${i}</li>`).join('')}</ul></div>`).join('')}
/* ---------- utilidades ---------- */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const store={get(k,d){try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const qs=new URLSearchParams(location.search);
function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('show');setTimeout(()=>e.classList.remove('show'),2800)}
function eqPhoto(e){return e.img?`<img loading="lazy" src="img/${e.img}.jpg" alt="${e.n}">`:`<div class="noimg">Foto pendiente</div>`}
function tagHTML(c){return `<span class="tag ${TC[c]||''}">${c}</span>`}

/* ---------- estructura común ---------- */
const PAGE=document.body.dataset.page;
const NAV=[['index','index.html','Inicio'],['equipos','equipos.html','Equipos'],['electronica','electronica.html','Electrónica'],['seguridad','seguridad.html','Seguridad'],['proyectos','proyectos.html','Proyectos'],['solicitudes','solicitudes.html','Solicitudes'],['nosotros','nosotros.html','Nosotros']];
const IC={
index:'<path d="M3 11l9-8 9 8v10h-6v-6H9v6H3z"/>',
equipos:'<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>',
electronica:'<rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"/>',
seguridad:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',
solicitudes:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4h6v3H9zM9 12h6M9 16h4"/>'};
document.body.insertAdjacentHTML('afterbegin',`
<nav class="top"><div class="wrap">
 <a href="index.html" class="brand" aria-label="Inicio"><img src="img/logoUTEC.png" alt="Logo UTEC"></a>
 <ul class="links">${NAV.map(n=>`<li><a href="${n[1]}" class="${n[0]===PAGE?'on':''}">${n[2]}</a></li>`).join('')}<li><a class="btn-res" href="${RESERVA_URL}" target="_blank" rel="noopener">Reservar</a></li></ul>
 <div class="status" id="status"><i class="dot" id="dot"></i><span id="stxt"></span></div>
 <button class="burger" id="burger" aria-label="Menú" aria-expanded="false"><i></i></button>
</div>
<div class="drawer" id="drawer">
 ${NAV.map(n=>`<a href="${n[1]}">${n[2]}</a>`).join('')}
 <a href="preguntas.html">Preguntas frecuentes</a>
 <a class="btn pri" href="${RESERVA_URL}" target="_blank" rel="noopener">Reservar mesa</a>
</div></nav>`);
document.body.insertAdjacentHTML('beforeend',`
<footer class="ft"><div class="wrap"><div class="cols">
 <div><img src="img/logoUTEC.png" alt="Logo UTEC" style="max-width:120px;margin-bottom:10px;filter:invert(1) brightness(2)"><p>UTEC Garage - Innovación y Prototipado</p><p>Garage L107 · 1er piso, Fase 2<br>Garage Sótano -1 · Fase 1</p><p style="margin-top:6px">Jirón Medrano Silva 165, Barranco, Lima</p></div>
 <div><h4>Enlaces</h4><a href="index.html">Inicio</a><a href="equipos.html">Equipos</a><a href="equipos.html#labs">Labs complementarios</a><a href="electronica.html">Electrónica</a><a href="seguridad.html">Políticas de Seguridad</a><a href="proyectos.html">Proyectos</a><a href="solicitudes.html">Solicitudes</a><a href="preguntas.html">Preguntas Frecuentes</a><a href="${RESERVA_URL}" target="_blank" rel="noopener">Reservar</a></div>
 <div><h4>Contacto</h4><p>Email: garage@utec.edu.pe</p><p style="margin-top:6px">Dirección de Infraestructura y Proyectos</p></div>
</div><div class="fbot">© 2026 UTEC Garage. Todos los derechos reservados.</div></div></footer>
<div class="bnav">${['index','equipos','electronica','seguridad','solicitudes'].map(k=>{const n=NAV.find(x=>x[0]===k);return `<a href="${n[1]}" class="${k===PAGE?'on':''}"><svg viewBox="0 0 24 24">${IC[k]}</svg><span>${n[2]}</span></a>`}).join('')}</div>
<button class="fab" id="fab" aria-label="Preguntas frecuentes"><span class="ft">¿Dudas? Pregúntanos</span><b class="fq">?</b></button>
<div class="chat" id="chat" role="dialog" aria-label="Preguntas frecuentes">
 <header><div><b>Preguntas frecuentes</b><small>UTEC Garage · respuestas al instante</small></div><button id="chatx" aria-label="Cerrar">✕</button></header>
 <div class="msgs" id="msgs"></div><div class="sugg" id="sugg"></div>
 <form id="cf"><input id="ci" placeholder="Escribe tu pregunta…" autocomplete="off"><button aria-label="Enviar">➤</button></form>
</div>
<div class="modal" id="modal"><div class="mbox" id="mbox"></div></div>
<div class="toast" id="toast"></div>`);
$('#burger').onclick=e=>{const o=$('#drawer').classList.toggle('open');e.currentTarget.classList.toggle('open',o);e.currentTarget.setAttribute('aria-expanded',o)};
$('#modal').addEventListener('click',e=>{if(e.target.id==='modal')closeM()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeM();$('#chat').classList.remove('open')}});
function openM(html,small){$('#mbox').className='mbox'+(small?' small':'');$('#mbox').innerHTML=html;$('#modal').classList.add('open')}
function closeM(){if(!$('#modal').classList.contains('open'))return;$('#modal').classList.remove('open');if(/eq=/.test(location.hash))history.replaceState(null,'',location.pathname+location.search)}

/* horario */
function status(){
 const hrs=$('#hours');
 if(!HORARIO_CONFIRMADO){if(hrs)hrs.innerHTML='<tr><td>Horario</td><td>Escríbenos a garage@utec.edu.pe</td></tr>';return}
 const d=new Date(),h=HORARIO[d.getDay()],x=d.getHours()+d.getMinutes()/60,on=!!h&&x>=h[0]&&x<h[1];
 $('#status').classList.add('show');$('#dot').className='dot'+(on?' on':'');$('#stxt').textContent=on?`Abierto hasta las ${h[1]}:00`:'Cerrado ahora';
 if(hrs)hrs.innerHTML=[1,2,3,4,5,6,0].map(i=>`<tr class="${i===d.getDay()?'today':''}"><td>${DIAS[i]}</td><td>${HORARIO[i]?HORARIO[i][0]+':00 – '+HORARIO[i][1]+':00':'Cerrado'}</td></tr>`).join('')}
status();

/* chat de preguntas frecuentes */
function bot(t){const l=t.toLowerCase();const k=KB.find(k=>k[0].some(w=>l.includes(w)));if(k)return k[1];
 const eq=EQ.find(e=>l.includes(e.n.toLowerCase().split(' ')[0])&&l.length>3);if(eq)return `Tenemos ${eq.n} (${eq.b} ${eq.m}). Requiere: ${eq.mod}. <a href="equipos.html#eq=${eq.id}">Ver ficha</a>`;
 return 'No tengo esa respuesta todavía. Revisa las <a href="preguntas.html">preguntas frecuentes</a> o escríbenos a <a href="mailto:garage@utec.edu.pe">garage@utec.edu.pe</a>.'}
function say(t,w){const m=$('#msgs');m.insertAdjacentHTML('beforeend',`<div class="m ${w}">${t}</div>`);m.scrollTop=1e6}
function ask(t){say(t.replace(/</g,'&lt;'),'u');setTimeout(()=>say(bot(t),'b'),300)}
function openChat(){$('#chat').classList.add('open');if(!$('#msgs').children.length)say('¡Hola! ¿En qué te podemos ayudar? Escribe tu pregunta o elige una opción.','b');setTimeout(()=>{if(innerWidth>720)$('#ci').focus()},50)}
$('#fab').onclick=()=>$('#chat').classList.contains('open')?$('#chat').classList.remove('open'):openChat();
$('#chatx').onclick=()=>$('#chat').classList.remove('open');
$('#sugg').innerHTML=['¿Dónde están?','¿Cómo pido un Arduino?','¿Cuál es la nota mínima?','Soy docente','¿Qué EPP necesito?'].map(s=>`<button type="button">${s}</button>`).join('');
$('#sugg').onclick=e=>{if(e.target.tagName==='BUTTON')ask(e.target.textContent)};
$('#cf').onsubmit=e=>{e.preventDefault();const v=$('#ci').value.trim();if(!v)return;$('#ci').value='';ask(v)};
