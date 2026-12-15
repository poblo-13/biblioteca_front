
import { NavLink } from 'react-router-dom'

const enlaces = [
    { ruta: '/', nombre: 'Inicio' },
    { ruta: '/catalogo', nombre: 'Catálogo' },
    { ruta: '/usuarios', nombre: 'Usuarios' },
    { ruta: '/prestamos', nombre: 'Préstamos' },
]

function Navbar() {
    return (
        <header className="border-b border-oliva/20 bg-blanco">
            <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-5 md:flex-row md:items-center md:justify-between">
                <NavLink to="/" className="flex items-center gap-3">
                    <span className="text-3xl">📚</span>

                    <span className="font-heading text-2xl font-bold text-bosque">
                        Lecturas para Todos
                    </span>
                </NavLink>

                <nav
                    aria-label="Navegación principal"
                    className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap"
                >
                    {enlaces.map((enlace) => (
                        <NavLink
                            key={enlace.ruta}
                            to={enlace.ruta}
                            end={enlace.ruta === '/'}
                            className={({ isActive }) =>
                                `rounded-lg px-4 py-2 text-center text-sm font-medium transition-colors ${isActive
                                    ? 'bg-bosque text-blanco'
                                    : 'text-bosque/75 hover:bg-crema hover:text-bosque'
                                }`
                            }
                        >
                            {enlace.nombre}
                        </NavLink>
                    ))}
                </nav>
            </div>
        </header>
    )
}

export default Navbar
