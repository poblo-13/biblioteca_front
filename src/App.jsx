
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Inicio from './pages/Inicio'
import Catalogo from './pages/Catalogo'
import Usuarios from './pages/Usuarios'
import Prestamos from './pages/Prestamos'

function App() {
  return (
    <div className="min-h-screen bg-crema">
      <Navbar />

      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/catalogo" element={<Catalogo />} />
        <Route path="/usuarios" element={<Usuarios />} />
        <Route path="/prestamos" element={<Prestamos />} />
      </Routes>
    </div>
  )
}

export default App
