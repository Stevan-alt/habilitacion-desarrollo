import TarjetaProyecto from './TarjetaProyecto'

export default function ListaProyectos({ proyectos }) {
  return (
    <ul className="lista">
      {proyectos.map((p) => (
        <li key={p.id}>
          <TarjetaProyecto proyecto={p} />
        </li>
      ))}
    </ul>
  )
}
