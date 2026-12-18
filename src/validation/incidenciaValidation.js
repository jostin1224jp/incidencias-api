const categorias = ["red", "software", "hardware"];
const prioridades = ["baja", "media", "alta"];
const estados = ["abierta", "resuelta"];

function validarTexto(titulo) {
  return typeof titulo === "string" && titulo.trim().length >= 5;
}

function validarCreacion(body) {
  const errores = [];
  if (!validarTexto(body.titulo)) {
    errores.push("titulo es obligatorio y debe tener al menos 5 caracteres");
  }
  if (!categorias.includes(body.categoria)) {
    errores.push(`categoria debe ser uno de: ${categorias.join(", ")}`);
  }
  if (!prioridades.includes(body.prioridad)) {
    errores.push(`prioridad debe ser uno de: ${prioridades.join(", ")}`);
  }
  return errores;
}

function validarActualizacion(body) {
  const errores = [];
  if (Object.keys(body).length === 0) {
    errores.push("Debe proporcionar prioridad o estado");
  }
  if (body.prioridad !== undefined && !prioridades.includes(body.prioridad)) {
    errores.push(`prioridad debe ser uno de: ${prioridades.join(", ")}`);
  }
  if (body.estado !== undefined && !estados.includes(body.estado)) {
    errores.push(`estado debe ser uno de: ${estados.join(", ")}`);
  }
  return errores;
}

module.exports = { categorias, prioridades, estados, validarCreacion, validarActualizacion };
