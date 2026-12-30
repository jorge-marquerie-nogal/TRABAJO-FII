// Selector de planes: orientación local, sin recopilar ni enviar datos.
const planes = {
  esencial: "Esencial — 1.490 EUR orientativos. Una aplicación web, hasta 10 rutas principales; 5 días laborables estimados.",
  profesional: "Profesional — 3.900 EUR orientativos. Aplicación web y API, con reunión de resultados; 10 días laborables estimados.",
  medida: "A medida — desde 7.500 EUR orientativos. Varios activos, infraestructura o necesidades específicas; duración según alcance."
};

function recomendarPlan(alcance) {
  return Object.hasOwn(planes, alcance)
    ? planes[alcance]
    : "Selecciona una opción para ver el plan orientativo.";
}

const selector = document.getElementById("alcance-plan");
const resultado = document.getElementById("resultado-plan");
const panel = document.getElementById("selector-plan");

if (selector && resultado && panel) {
  function actualizarResultado() {
    resultado.textContent = recomendarPlan(selector.value);
  }

  selector.addEventListener("change", actualizarResultado);
  actualizarResultado();
  panel.hidden = false;
}
