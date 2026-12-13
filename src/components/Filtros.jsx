const ESTADOS = ['pendiente', 'en progreso', 'finalizado']

export default function Filtros({
  estado,
  responsable,
  responsables,
  onEstado,
  onResponsable,
  onLimpiar
}) {
  return (
    <section className="filtros" aria-label="Filtros">
      <label>
        Estado
        <select value={estado} onChange={(e) => onEstado(e.target.value)}>
          <option value="todos">Todos</option>
          {ESTADOS.map((e) => (
            <option key={e} value={e}>
              {e}
            </option>
          ))}
        </select>
      </label>
      <label>
        Responsable
        <select value={responsable} onChange={(e) => onResponsable(e.target.value)}>
          <option value="todos">Todos</option>
          {responsables.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </label>
      <button className="boton boton-secundario" onClick={onLimpiar}>
        Limpiar filtros
      </button>
    </section>
  )
}
