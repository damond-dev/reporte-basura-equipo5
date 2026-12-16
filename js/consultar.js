// Pestañas Reportar/Consultar (HU6: consultar el estado de un reporte).
const vistaReportar = document.getElementById('vista-reportar');
const vistaConsultar = document.getElementById('vista-consultar');
const tabR = document.getElementById('tab-reportar');
const tabC = document.getElementById('tab-consultar');

function mostrar(consultar) {
  vistaReportar.hidden = consultar;
  vistaConsultar.hidden = !consultar;
  tabR.classList.toggle('activa', !consultar);
  tabC.classList.toggle('activa', consultar);
  tabR.setAttribute('aria-selected', String(!consultar));
  tabC.setAttribute('aria-selected', String(consultar));
}
tabR.addEventListener('click', () => mostrar(false));
tabC.addEventListener('click', () => mostrar(true));

document.getElementById('form-consulta').addEventListener('submit', (e) => {
  e.preventDefault();
  const campo = document.getElementById('numero');
  const error = document.getElementById('error-numero');
  const salida = document.getElementById('resultado');
  salida.innerHTML = '';
  if (!campo.value.trim()) { error.textContent = 'Escribe el número de tu reporte.'; return; }
  const r = Almacen.buscar(campo.value);
  if (!r) { error.textContent = 'No existe ningún reporte con ese número. Revisa que esté bien escrito.'; return; }
  error.textContent = '';
  const fecha = new Date(r.fecha).toLocaleDateString('es');
  salida.innerHTML = '<div class="resultado"><h3>' + r.numero + ' <span class="estado ' + r.estado + '">' +
    r.estado + '</span></h3><p></p><small>Enviado el ' + fecha + '</small></div>';
  salida.querySelector('p').textContent = r.direccion; // textContent evita inyectar HTML
});
