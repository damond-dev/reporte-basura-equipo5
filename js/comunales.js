// HU3: acceso del personal (SIMULADO: no es seguro, solo para el prototipo).
// HU4: lista de reportes. HU5: cambio de estado.
const USUARIO = 'comunales', CLAVE = 'comunales2026';
const formAcceso = document.getElementById('form-acceso');
const panel = document.getElementById('panel');
const salir = document.getElementById('salir');
const lista = document.getElementById('lista');
let filtro = 'pendiente';

function entrar(ok) {
  formAcceso.hidden = ok; panel.hidden = !ok; salir.hidden = !ok;
  if (ok) dibujar();
}

formAcceso.addEventListener('submit', (e) => {
  e.preventDefault();
  const u = document.getElementById('usuario').value.trim();
  const c = document.getElementById('clave').value;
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

function dibujar() {
  if (!sessionStorage.getItem('personal')) return entrar(false); // solo personal identificado
  const reportes = Almacen.porEstado(filtro);
  lista.innerHTML = '';
  if (!reportes.length) { lista.innerHTML = '<p class="vacio">No hay reportes en este estado.</p>'; return; }
  reportes.forEach(r => {
    const div = document.createElement('div'); div.className = 'reporte';
    const h = document.createElement('h3'); h.textContent = r.numero + ' · ' + r.direccion;
    const p = document.createElement('p'); p.textContent = r.descripcion;
    const f = document.createElement('small'); f.textContent = new Date(r.fecha).toLocaleString('es');
    div.append(h, p);
    if (r.foto) { const i = document.createElement('img'); i.src = r.foto; i.alt = 'Foto del reporte ' + r.numero; div.append(i); }
    const sel = document.createElement('select'); sel.setAttribute('aria-label', 'Estado de ' + r.numero);
    Almacen.ESTADOS.forEach(s => { const o = new Option(s, s, false, s === r.estado); sel.add(o); });
    sel.addEventListener('change', () => { Almacen.cambiarEstado(r.numero, sel.value); dibujar(); });
    div.append(f, document.createElement('br'), sel);
    lista.append(div);
  });
}
entrar(!!sessionStorage.getItem('personal'));
