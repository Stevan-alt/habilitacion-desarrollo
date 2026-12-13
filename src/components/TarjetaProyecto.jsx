const formatoFecha = new Intl.DateTimeFormat('es-CO', {
  day: '2-digit',
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC'
})

export default function TarjetaProyecto({ proyecto }) {
  const { nombre, descripcion, estado, responsable, fechaLimite, avance } = proyecto
  const clase = estado.replace(' ', '-')

  return (
    <article className="tarjeta-proyecto">
      <header>
        <h3>{nombre}</h3>
        <span className={`etiqueta etiqueta-${clase}`}>{estado}</span>
      </header>
      <p>{descripcion}</p>
      <dl>
        <div>
          <dt>Responsable</dt>
          <dd>{responsable}</dd>
        </div>
        <div>
          <dt>Fecha límite</dt>
          <dd>
            <time dateTime={fechaLimite}>{formatoFecha.format(new Date(fechaLimite))}</time>
          </dd>
        </div>
      </dl>
      <div className="avance">
        <progress value={avance} max="100" aria-label={`Avance de ${nombre}`} />
        <span>{avance}%</span>
      </div>
    </article>
  )
}
