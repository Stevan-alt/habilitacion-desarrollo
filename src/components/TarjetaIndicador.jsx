export default function TarjetaIndicador({ titulo, valor }) {
  return (
    <article className="tarjeta-indicador">
      <h2>{titulo}</h2>
      <p>{valor}</p>
    </article>
  )
}
