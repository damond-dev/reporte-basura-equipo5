// HU3: acceso del personal (SIMULADO: no es seguro, solo para el prototipo).
// HU4: lista de reportes. HU5: cambio de estado.
const USUARIO = 'comunales', CLAVE = 'comunales2026';
const formAcceso = document.getElementById('form-acceso');
const panel = document.getElementById('panel');
const salir = document.getElementById('salir');
const lista = document.getElementById('lista');
const campoUsuario = document.getElementById('usuario');
const campoClave = document.getElementById('clave');
const verClave = document.getElementById('ver-clave');
const botonRellenar = document.getElementById('rellenar');
let filtro = 'pendiente';

function entrar(ok) {
  formAcceso.hidden = ok; panel.hidden = !ok; salir.hidden = !ok;
  document.body.classList.toggle('sesion-activa', ok);
  if (ok) dibujar();
}

// Botón de ayuda del prototipo: rellena las credenciales de prueba visibles.
botonRellenar.addEventListener('click', () => {
  campoUsuario.value = USUARIO;
  campoClave.value = CLAVE;
  document.getElementById('error-acceso').textContent = '';
  formAcceso.querySelector('button[type=submit]').focus();
});

// Mostrar u ocultar la contraseña mientras se escribe.
verClave.addEventListener('click', () => {
  const oculta = campoClave.type === 'password';
  campoClave.type = oculta ? 'text' : 'password';
  verClave.textContent = oculta ? 'Ocultar' : 'Mostrar';
  verClave.setAttribute('aria-label', oculta ? 'Ocultar contraseña' : 'Mostrar contraseña');
});

formAcceso.addEventListener('submit', (e) => {
  e.preventDefault();
  const u = campoUsuario.value.trim();
  const c = campoClave.value;
  const error = document.getElementById('error-acceso');
  if (u === USUARIO && c === CLAVE) {
    sessionStorage.setItem('personal', '1');
    error.textContent = '';
    entrar(true);
  } else {
    error.textContent = 'Usuario o contraseña incorrectos.';
  }
});
salir.addEventListener('click', () => { sessionStorage.removeItem('personal'); entrar(false); });

document.getElementById('filtros').addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  filtro = b.dataset.estado;
  document.querySelectorAll('#filtros button').forEach(x => x.classList.toggle('activo', x === b));
  dibujar();
});

// Actualiza las tarjetas de resumen y los contadores de las pestañas.
function actualizarContadores() {
  Almacen.ESTADOS.forEach((estado) => {
    const total = Almacen.porEstado(estado).length;
    const resumen = document.getElementById('cont-' + estado);
    if (resumen) resumen.textContent = total;
    const contador = document.querySelector('#filtros button[data-estado="' + estado + '"] .contador');
    if (contador) contador.textContent = total;
  });
}

function dibujar() {
  if (!sessionStorage.getItem('personal')) return entrar(false); // solo personal identificado
  const reportes = Almacen.porEstado(filtro);
  actualizarContadores();
  lista.innerHTML = '';
  if (!reportes.length) { lista.innerHTML = '<p class="vacio">No hay reportes en este estado.</p>'; return; }
  reportes.forEach((r, i) => {
    const div = document.createElement('article'); div.className = 'reporte';
    div.style.setProperty('--i', i);

    const cabecera = document.createElement('div'); cabecera.className = 'reporte-cabecera';
    const numero = document.createElement('span'); numero.className = 'reporte-numero'; numero.textContent = r.numero;
    const estado = document.createElement('span'); estado.className = 'estado ' + r.estado; estado.textContent = r.estado;
    cabecera.append(numero, estado);

    const h = document.createElement('h3'); h.textContent = r.direccion;
    const p = document.createElement('p'); p.textContent = r.descripcion;
    div.append(cabecera, h, p);
    if (r.foto) { const img = document.createElement('img'); img.src = r.foto; img.alt = 'Foto del reporte ' + r.numero; img.loading = 'lazy'; div.append(img); }

    const pie = document.createElement('div'); pie.className = 'reporte-pie';
    const f = document.createElement('small'); f.textContent = new Date(r.fecha).toLocaleString('es');
    const etiqueta = document.createElement('label'); etiqueta.htmlFor = 'estado-' + r.numero; etiqueta.textContent = 'Estado';
    const sel = document.createElement('select'); sel.id = 'estado-' + r.numero; sel.setAttribute('aria-label', 'Estado de ' + r.numero);
    Almacen.ESTADOS.forEach(s => { const o = new Option(s, s, false, s === r.estado); sel.add(o); });
    sel.addEventListener('change', () => { Almacen.cambiarEstado(r.numero, sel.value); dibujar(); });
    const bloqueEstado = document.createElement('div'); bloqueEstado.append(etiqueta, sel);
    pie.append(f, bloqueEstado);
    div.append(pie);
    lista.append(div);
  });
}

entrar(!!sessionStorage.getItem('personal'));
