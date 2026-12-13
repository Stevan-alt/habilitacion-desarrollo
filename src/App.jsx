import { useMemo, useState } from 'react'
import { useProyectos } from './hooks/useProyectos'
import Indicadores from './components/Indicadores'
import Filtros from './components/Filtros'
import ListaProyectos from './components/ListaProyectos'
import MensajeEstado from './components/MensajeEstado'

export default function App() {
  const { proyectos, cargando, error, recargar } = useProyectos()
  const [estado, setEstado] = useState('todos')
  const [responsable, setResponsable] = useState('todos')

  const responsables = useMemo(
    () => [...new Set(proyectos.map((p) => p.responsable))].sort(),
    [proyectos]
  )

  const filtrados = useMemo(
    () =>
      proyectos.filter(
        (p) =>
          (estado === 'todos' || p.estado === estado) &&
          (responsable === 'todos' || p.responsable === responsable)
      ),
    [proyectos, estado, responsable]
  )

  const limpiarFiltros = () => {
    setEstado('todos')
    setResponsable('todos')
  }

  return (
    <div className="app">
      <header className="cabecera">
        <h1>Panel de seguimiento de proyectos</h1>
        <button className="boton" onClick={recargar} disabled={cargando}>
          Actualizar
        </button>
      </header>

      <main>
        {cargando && <MensajeEstado tipo="cargando" texto="Cargando proyectos..." />}

        {!cargando && error && (
          <MensajeEstado
            tipo="error"
            texto={error}
            accion={{ etiqueta: 'Reintentar', onClick: recargar }}
          />
        )}

        {!cargando && !error && proyectos.length === 0 && (
          <MensajeEstado tipo="vacio" texto="No hay proyectos registrados." />
        )}

        {!cargando && !error && proyectos.length > 0 && (
          <>
            <Indicadores proyectos={proyectos} />
            <Filtros
              estado={estado}
              responsable={responsable}
              responsables={responsables}
              onEstado={setEstado}
              onResponsable={setResponsable}
              onLimpiar={limpiarFiltros}
            />
            {filtrados.length === 0 ? (
              <MensajeEstado
                tipo="vacio"
                texto="Ningún proyecto coincide con los filtros."
                accion={{ etiqueta: 'Limpiar filtros', onClick: limpiarFiltros }}
              />
            ) : (
              <ListaProyectos proyectos={filtrados} />
            )}
          </>
        )}
      </main>

      <footer className="pie">Stevan Marcon Márquez</footer>
    </div>
  )
}
