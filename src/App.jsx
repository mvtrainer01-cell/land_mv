import { useState } from 'react'
import Hero from './components/Hero.jsx'
import Beneficios from './components/Beneficios.jsx'
import Modalidades from './components/Modalidades.jsx'
import Horarios from './components/Horarios.jsx'
import Sobre from './components/Sobre.jsx'
import Resultados from './components/Resultados.jsx'
import Localizacao from './components/Localizacao.jsx'
import Footer from './components/Footer.jsx'
import WhatsAppFlutuante from './components/WhatsAppFlutuante.jsx'

export default function App() {
  // Filtro da grade de horários — compartilhado entre Modalidades e Horários
  const [filtro, setFiltro] = useState('todos')

  return (
    <>
      <Hero />
      <main>
        <Beneficios />
        <Modalidades onVerHorarios={setFiltro} />
        <Horarios filtro={filtro} onFiltrar={setFiltro} />
        <Sobre />
        <Resultados />
        <Localizacao />
      </main>
      <Footer />
      <WhatsAppFlutuante />
    </>
  )
}
