import TarjetaIndicador from './TarjetaIndicador'

export default function Indicadores({ proyectos }) {
  const total = proyectos.length
  const contar = (estado) => proyectos.filter((p) => p.estado === estado).length
  const promedio = Math.round(proyectos.reduce((suma, p) => suma + p.avance, 0) / total)

  return (
    <section className="indicadores" aria-label="Indicadores">
      <TarjetaIndicador titulo="Total" valor={total} />
      <TarjetaIndicador titulo="Pendientes" valor={contar('pendiente')} />
      <TarjetaIndicador titulo="En progreso" valor={contar('en progreso')} />
      <TarjetaIndicador titulo="Finalizados" valor={contar('finalizado')} />
      <TarjetaIndicador titulo="Avance promedio" valor={`${promedio}%`} />
    </section>
  )
}
