export default function MensajeEstado({ tipo, texto, accion }) {
  return (
    <div className={`mensaje mensaje-${tipo}`} role={tipo === 'error' ? 'alert' : 'status'}>
      {tipo === 'cargando' && <span className="spinner" aria-hidden="true" />}
      <p>{texto}</p>
      {accion && (
        <button className="boton" onClick={accion.onClick}>
          {accion.etiqueta}
        </button>
      )}
    </div>
  )
}
