const incidencias = [
  {
    id: 1,
    codigo: "INC-001",
    titulo: "Problema de red",
    categoria: "red",
    prioridad: "alta",
    estado: "abierta",
    fechaRegistro: "2026-12-18T10:00:00.000Z"
  },
  {
    id: 2,
    codigo: "INC-002",
    titulo: "Error de software",
    categoria: "software",
    prioridad: "media",
    estado: "resuelta",
    fechaRegistro: "2026-12-18T10:15:00.000Z"
  }
];

let siguienteId = 3;

module.exports = {
  listar(filtros = {}) {
    return incidencias.filter((incidencia) => {
      const coincideEstado = !filtros.estado || incidencia.estado === filtros.estado;
      const coincideCategoria = !filtros.categoria || incidencia.categoria === filtros.categoria;
      return coincideEstado && coincideCategoria;
    });
  },

  buscarPorId(id) {
    return incidencias.find((incidencia) => incidencia.id === id);
  },

  crear(datos) {
    const incidencia = {
      id: siguienteId++,
      codigo: `INC-${String(siguienteId - 1).padStart(3, "0")}`,
      titulo: datos.titulo.trim(),
      categoria: datos.categoria,
      prioridad: datos.prioridad,
      estado: "abierta",
      fechaRegistro: new Date().toISOString()
    };
    incidencias.push(incidencia);
    return incidencia;
  },

  actualizar(incidencia, datos) {
    if (datos.prioridad !== undefined) incidencia.prioridad = datos.prioridad;
    if (datos.estado !== undefined) incidencia.estado = datos.estado;
    return incidencia;
  }
};
