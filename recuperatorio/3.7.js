function Modificar_Imagen () {
const imagen = document.getElementById (".imagen");
const ancho = document.getElementById (".ancho").value;
const alto = document.getElementById ("alto").value;
const borde = document.getElementById ("borde").value;
imagen.style.width = ancho + 'px';
imagen.style.height = alto + 'px';
imagen.style.borderRadius = borde + 'px';
}

