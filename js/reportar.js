// HU1: reportar un punto con basura. HU2: adjuntar una foto.
const form = document.getElementById('form-reporte');
const campoFoto = document.getElementById('foto');
const vista = document.getElementById('vista-previa');
const confirmacion = document.getElementById('confirmacion');
let fotoReducida = null;

function mostrarError(id, mensaje) {
  document.getElementById('error-' + id).textContent = mensaje;
}

// Limpia el aviso en cuanto la persona empieza a corregir el campo.
['direccion', 'descripcion'].forEach((id) => {
  document.getElementById(id).addEventListener('input', () => mostrarError(id, ''));
});

// Reduce la foto para que quepa en localStorage.
function reducirImagen(archivo) {
  return new Promise((resolver, rechazar) => {
    const lector = new FileReader();
    lector.onerror = () => rechazar();
    lector.onload = () => {
      const img = new Image();
      img.onerror = () => rechazar();
      img.onload = () => {
        const escala = Math.min(1, 800 / Math.max(img.width, img.height));
        const lienzo = document.createElement('canvas');
        lienzo.width = img.width * escala;
        lienzo.height = img.height * escala;
        lienzo.getContext('2d').drawImage(img, 0, 0, lienzo.width, lienzo.height);
        resolver(lienzo.toDataURL('image/jpeg', 0.7));
      };
      img.src = lector.result;
    };
    lector.readAsDataURL(archivo);
  });
}

campoFoto.addEventListener('change', async () => {
  mostrarError('foto', '');
  fotoReducida = null;
  vista.hidden = true;
  const archivo = campoFoto.files[0];
  if (!archivo) return;
  if (!['image/jpeg', 'image/png'].includes(archivo.type)) {
    campoFoto.value = '';
    mostrarError('foto', 'Elige una imagen JPG o PNG.');
    return;
  }
  try {
    fotoReducida = await reducirImagen(archivo);
    vista.src = fotoReducida;
    vista.hidden = false;
  } catch (e) {
    campoFoto.value = '';
    mostrarError('foto', 'No se pudo leer la imagen. Prueba con otra.');
  }
});

form.addEventListener('submit', (evento) => {
  evento.preventDefault();
  const direccion = document.getElementById('direccion').value.trim();
  const descripcion = document.getElementById('descripcion').value.trim();
  mostrarError('direccion', direccion ? '' : 'Escribe la dirección o una referencia.');
  mostrarError('descripcion', descripcion ? '' : 'Cuéntanos qué está pasando.');
  if (!direccion || !descripcion) return;

  try {
    const reporte = Almacen.agregar({ direccion, descripcion, foto: fotoReducida });
    document.getElementById('numero-reporte').textContent = reporte.numero;
    form.hidden = true;
    confirmacion.hidden = false;
  } catch (e) {
    mostrarError('foto', 'No hay espacio para guardar la foto. Prueba con una más pequeña.');
  }
});

document.getElementById('nuevo').addEventListener('click', () => {
  form.reset();
  fotoReducida = null;
  vista.hidden = true;
  confirmacion.hidden = true;
  form.hidden = false;
});
