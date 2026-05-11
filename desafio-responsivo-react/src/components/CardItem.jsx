function CardItem({ titulo, descricao, status, categoria }) {
  return (
    <div className="card">
      <h2>{titulo}</h2>

      <p>{descricao}</p>

      <span className="status">
        Status: {status}
      </span>

      <span className="categoria">
        Categoria: {categoria}
      </span>

      <button>Ver detalhes</button>
    </div>
  )
}

export default CardItem