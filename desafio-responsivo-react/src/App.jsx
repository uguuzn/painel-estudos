import { useState } from "react"
import "./App.css"

import Header from "./components/Header"
import CardItem from "./components/CardItem"
import Filtro from "./components/Filtro"

function App() {

  const estudos = [
    {
      titulo: "React",
      descricao: "Estudar componentes e props",
      status: "Em andamento",
      categoria: "Front-end"
    },

    {
      titulo: "JavaScript",
      descricao: "Praticar arrays e funções",
      status: "Finalizado",
      categoria: "Programação"
    },

    {
      titulo: "CSS Responsivo",
      descricao: "Treinar media queries",
      status: "Disponível",
      categoria: "Design"
    },

    {
      titulo: "Node.js",
      descricao: "Criar APIs simples",
      status: "Pendente",
      categoria: "Back-end"
    },

    {
      titulo: "Banco de Dados",
      descricao: "Revisar comandos SQL",
      status: "Em andamento",
      categoria: "Banco"
    },

    {
      titulo: "GitHub",
      descricao: "Subir projetos",
      status: "Disponível",
      categoria: "Ferramentas"
    }
  ]

  const [filtro, setFiltro] = useState("Todos")

  const estudosFiltrados =
    filtro === "Todos"
      ? estudos
      : estudos.filter(item => item.status === filtro)

  return (
    <div className="container">

      <Header />

      <Filtro
        filtro={filtro}
        setFiltro={setFiltro}
      />

      <div className="cards">
        {estudosFiltrados.map((item, index) => (
          <CardItem
            key={index}
            titulo={item.titulo}
            descricao={item.descricao}
            status={item.status}
            categoria={item.categoria}
          />
        ))}
      </div>

    </div>
  )
}

export default App