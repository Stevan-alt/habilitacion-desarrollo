import { useCallback, useEffect, useState } from 'react'
import { obtenerProyectos } from '../services/proyectosService'

export function useProyectos() {
  const [proyectos, setProyectos] = useState([])
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  const cargar = useCallback(async () => {
    setCargando(true)
    setError(null)
    try {
      const datos = await obtenerProyectos()
      setProyectos(datos)
    } catch (e) {
      setProyectos([])
      setError(e.message)
    } finally {
      setCargando(false)
    }
  }, [])

  useEffect(() => {
    cargar()
  }, [cargar])

  return { proyectos, cargando, error, recargar: cargar }
}
