
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { obtenerLibros } from '../services/librosApi'
import { seleccionarGenero } from '../store/bibliotecaSlice'
import PortadaLibro from '../components/PortadaLibro'

function Catalogo() {
    const [libros, setLibros] = useState([])
    const [cargando, setCargando] = useState(true)
    const [error, setError] = useState(null)

    const dispatch = useDispatch()

    const generoSeleccionado = useSelector(
        (state) => state.biblioteca.generoSeleccionado
    )

    // Obtener los géneros disponibles
    const generos = [...new Set(libros.map((libro) => libro.genero))]

    // Filtrar los libros según el género seleccionado
    const librosFiltrados = libros.filter(
        (libro) =>
            generoSeleccionado === 'Todos' ||
            libro.genero === generoSeleccionado
    )

    // Mostrar como máximo 10 libros de cada género
    const contadorPorGenero = new Map()

    const librosVisibles = librosFiltrados.filter((libro) => {
        const cantidad = contadorPorGenero.get(libro.genero) ?? 0

        if (cantidad >= 10) {
            return false
        }

        contadorPorGenero.set(libro.genero, cantidad + 1)
        return true
    })

    // Consultar los libros desde la API REST mock
    useEffect(() => {
        let activo = true

        async function cargarLibros() {
            try {
                const datos = await obtenerLibros()

                if (activo) {
                    setLibros(datos)
                }
            } catch {
                if (activo) {
                    setError('No fue posible cargar los libros.')
                }
            } finally {
                if (activo) {
                    setCargando(false)
                }
            }
        }

        cargarLibros()

        return () => {
            activo = false
        }
    }, [])

    return (
        <main className="mx-auto min-h-screen max-w-6xl px-4 py-8 sm:px-6 sm:py-12">
            {/* Encabezado */}
            <section className="mb-8 sm:mb-10">
                <span className="text-sm font-semibold tracking-widest text-oliva uppercase">
                    Nuestra colección
                </span>

                <h1 className="mt-3 font-heading text-3xl font-bold text-bosque sm:text-4xl">
                    Catálogo de libros
                </h1>

                <p className="mt-4 text-bosque/70">
                    Explora nuestra colección y consulta la disponibilidad
                    de cada libro.
                </p>
            </section>

            {/* Filtro por género */}
            <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                <label
                    htmlFor="filtro-genero"
                    className="font-medium text-bosque"
                >
                    Filtrar por género:
                </label>

                <select
                    id="filtro-genero"
                    value={generoSeleccionado}
                    onChange={(evento) =>
                        dispatch(seleccionarGenero(evento.target.value))
                    }
                    className="w-full min-w-0 rounded-xl border border-oliva/30 bg-blanco px-4 py-3 text-bosque focus:border-bosque focus:outline-none sm:w-auto"
                >
                    <option value="Todos">Todos los géneros</option>

                    {generos.map((genero) => (
                        <option key={genero} value={genero}>
                            {genero}
                        </option>
                    ))}
                </select>
            </div>

            {/* Estado de carga */}
            {cargando && (
                <p role="status" className="text-bosque/70">
                    Cargando libros...
                </p>
            )}

            {/* Estado de error */}
            {error && (
                <div
                    role="alert"
                    className="rounded-xl border border-terracota bg-blanco p-5 text-bosque"
                >
                    No fue posible cargar los libros.
                </div>
            )}

            {/* Catálogo vacío */}
            {!cargando && !error && libros.length === 0 && (
                <p className="text-bosque/70">
                    No hay libros disponibles para mostrar.
                </p>
            )}

            {/* Filtro sin resultados */}
            {!cargando &&
                !error &&
                libros.length > 0 &&
                librosVisibles.length === 0 && (
                    <p className="text-bosque/70">
                        No se encontraron libros para el género seleccionado.
                    </p>
                )}

            {/* Listado de libros */}
            {!cargando && !error && librosVisibles.length > 0 && (
                <section
                    aria-label="Listado de libros"
                    className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3"
                >
                    {librosVisibles.map((libro) => (
                        <article
                            key={libro.id}
                            className="min-w-0 rounded-2xl border border-oliva/20 bg-blanco p-4 shadow-sm sm:p-6"
                        >
                            {/* Portada del libro */}
                            <PortadaLibro
                                isbn={libro.isbn}
                                titulo={libro.titulo}
                            />

                            {/* Género */}
                            <span className="inline-block rounded-full bg-crema px-3 py-1 text-xs font-semibold text-bosque">
                                {libro.genero}
                            </span>

                            {/* Información del libro */}
                            <h2 className="mt-5 break-words font-heading text-xl font-bold text-bosque sm:text-2xl">
                                {libro.titulo}
                            </h2>

                            <p className="mt-2 text-sm text-bosque/70">
                                {libro.autor}
                            </p>

                            <p className="mt-4 break-all text-xs text-bosque/60">
                                ISBN: {libro.isbn}
                            </p>

                            {/* Disponibilidad */}
                            <div className="mt-6 border-t border-oliva/20 pt-5">
                                <div className="flex items-center justify-between gap-3">
                                    <span className="text-sm text-bosque/70">
                                        Disponibles
                                    </span>

                                    <span className="font-semibold text-bosque">
                                        {libro.copiasDisponibles}
                                    </span>
                                </div>

                                <div className="mt-3 flex items-center justify-between gap-3">
                                    <span className="text-sm text-bosque/70">
                                        Prestadas
                                    </span>

                                    <span className="font-semibold text-terracota">
                                        {libro.copiasPrestadas}
                                    </span>
                                </div>

                                <div className="mt-3 flex items-center justify-between gap-3">
                                    <span className="text-sm text-bosque/70">
                                        Total de copias
                                    </span>

                                    <span className="font-semibold text-bosque">
                                        {libro.copiasTotales}
                                    </span>
                                </div>
                            </div>

                            {/* Usuarios con préstamos activos */}
                            <div className="mt-6 border-t border-oliva/20 pt-5">
                                <h3 className="mb-3 text-sm font-semibold text-bosque">
                                    Usuarios con préstamos activos
                                </h3>

                                {libro.usuariosConPrestamo?.length > 0 ? (
                                    <ul className="space-y-2">
                                        {libro.usuariosConPrestamo.map((usuario) => (
                                            <li
                                                key={usuario.id}
                                                className="flex items-center gap-2 rounded-lg bg-crema px-3 py-2 text-sm text-bosque"
                                            >
                                                <span aria-hidden="true">👤</span>
                                                <span className="min-w-0 break-words">
                                                    {usuario.nombre}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <p className="text-sm text-bosque/60">
                                        No hay préstamos activos para este libro.
                                    </p>
                                )}
                            </div>
                        </article>
                    ))}
                </section>
            )}
        </main>
    )
}

export default Catalogo
