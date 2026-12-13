const URL_DATOS = `${import.meta.env.BASE_URL}data/proyectos.json`

export async function obtenerProyectos() {
  const respuesta = await fetch(URL_DATOS)
  if (!respuesta.ok) {
    throw new Error(`No se pudo cargar la información (código ${respuesta.status})`)
  }
  const datos = await respuesta.json()
  if (!Array.isArray(datos)) {
    throw new Error('El formato de los datos no es válido')
  }
  return datos
}
