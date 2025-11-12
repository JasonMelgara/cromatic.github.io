// Script para efecto desplegable (acordeón)
document.querySelectorAll(".acordeon-header").forEach((header) => {
  header.addEventListener("click", () => {
    const item = header.parentElement;
    item.classList.toggle("active");

    // Cierra los demás si solo quieres uno abierto a la vez:
    document.querySelectorAll(".acordeon-item").forEach((otherItem) => {
      if (otherItem !== item) {
        otherItem.classList.remove("active");
      }
    });
  });
});


// === Simular descarga de material del curso ===
document.getElementById('btnDescargar').addEventListener('click', () => {
  const confirmacion = confirm("¿Deseas descargar el material del curso en formato PDF?");
  if (confirmacion) {
    // Crear un enlace temporal para simular la descarga
    const enlace = document.createElement('a');
    enlace.href = '../material/Material_Teoria_Color.pdf'; // ruta simulada
    enlace.download = 'Material_Teoria_Color.pdf';
    document.body.appendChild(enlace);
    enlace.click();
    document.body.removeChild(enlace);
    alert("Descarga simulada iniciada. (En un entorno real, se abriría tu administrador de archivos)");
  }
});
