// Guarda los reportes en localStorage del navegador (prototipo sin servidor).
const Almacen = (() => {
  const CLAVE = 'reportes-basura';
  const ESTADOS = ['pendiente', 'programado', 'recogido'];

  function leer() {
    try { return JSON.parse(localStorage.getItem(CLAVE)) || []; }
    catch (e) { return []; }
  }
  function guardar(reportes) { localStorage.setItem(CLAVE, JSON.stringify(reportes)); }

  // HU1/HU2: agrega un reporte y devuelve su número (R-0001, R-0002...).
  function agregar({ direccion, descripcion, foto }) {
    const reportes = leer();
    const reporte = {
      numero: 'R-' + String(reportes.length + 1).padStart(4, '0'),
      direccion, descripcion, foto: foto || null,
      estado: 'pendiente', fecha: new Date().toISOString()
    };
    reportes.push(reporte);
    guardar(reportes);
    return reporte;
  }
  // HU6: busca un reporte por su número.
  function buscar(numero) {
    return leer().find(r => r.numero === numero.trim().toUpperCase()) || null;
  }
  // HU4: reportes de un estado, del más antiguo al más reciente.
  function porEstado(estado) {
    return leer().filter(r => r.estado === estado)
                 .sort((a, b) => a.fecha.localeCompare(b.fecha));
  }
  // HU5: cambia el estado de un reporte.
  function cambiarEstado(numero, estado) {
    if (!ESTADOS.includes(estado)) return false;
    const reportes = leer();
    const r = reportes.find(x => x.numero === numero);
    if (!r) return false;
    r.estado = estado;
    guardar(reportes);
    return true;
  }
  return { agregar, buscar, porEstado, cambiarEstado, ESTADOS };
})();
