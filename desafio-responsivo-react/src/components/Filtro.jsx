function Filtro({ filtro, setFiltro }) {
  return (
    <div className="filtro">
      <button onClick={() => setFiltro("Todos")}>
        Todos
      </button>

      <button onClick={() => setFiltro("Disponível")}>
        Disponível
      </button>

      <button onClick={() => setFiltro("Em andamento")}>
        Em andamento
      </button>

      <button onClick={() => setFiltro("Finalizado")}>
        Finalizado
      </button>

      <button onClick={() => setFiltro("Pendente")}>
        Pendente
      </button>
    </div>
  )
}

export default Filtro