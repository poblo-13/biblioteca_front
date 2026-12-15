
import { useQuery } from '@apollo/client/react'
import { OBTENER_USUARIOS } from '../graphql/queries'

function Usuarios() {
    const { data, loading, error } = useQuery(OBTENER_USUARIOS)

    const usuarios = data?.usuarios ?? []

    function formatearFecha(fecha) {
        if (!fecha) return 'Pendiente'

        return fecha.split('-').reverse().join('/')
    }

    return (
        <main className="mx-auto min-h-screen max-w-6xl px-6 py-12">
            {/* Encabezado */}
            <section className="mb-10">
                <span className="text-sm font-semibold tracking-widest text-oliva uppercase">
                    Nuestra comunidad
                </span>

                <h1 className="mt-3 font-heading text-4xl font-bold text-bosque">
                    Usuarios de la biblioteca
                </h1>

                <p className="mt-4 text-bosque/70">
                    Conoce a nuestros usuarios y consulta los libros
                    que han solicitado en préstamo.
                </p>
            </section>

            {/* Estado de carga */}
            {loading && (
                <p role="status" className="text-bosque/70">
                    Cargando usuarios...
                </p>
            )}

            {/* Estado de error */}
            {error && (
                <div
                    role="alert"
                    className="rounded-xl border border-terracota bg-blanco p-5 text-bosque"
                >
                    No fue posible cargar los usuarios.
                </div>
            )}

            {/* Sin usuarios */}
            {!loading && !error && usuarios.length === 0 && (
                <p className="text-bosque/70">
                    No hay usuarios registrados.
                </p>
            )}

            {/* Listado de usuarios */}
            {!loading && !error && usuarios.length > 0 && (
                <section
                    aria-label="Listado de usuarios"
                    className="grid gap-6 lg:grid-cols-2"
                >
                    {usuarios.map((usuario) => (
                        <article
                            key={usuario.id}
                            className="rounded-2xl border border-oliva/20 bg-blanco p-6 shadow-sm"
                        >
                            {/* Información del usuario */}
                            <div className="flex items-center gap-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-crema text-xl">
                                    👤
                                </div>

                                <div>
                                    <h2 className="font-heading text-2xl font-bold text-bosque">
                                        {usuario.nombre}
                                    </h2>

                                    <p className="text-sm text-bosque/60">
                                        {usuario.prestamos.length} préstamo(s) registrados
                                    </p>
                                </div>
                            </div>

                            {/* Préstamos del usuario */}
                            <div className="mt-6 border-t border-oliva/20 pt-5">
                                <h3 className="mb-4 font-semibold text-bosque">
                                    Historial de préstamos
                                </h3>

                                {usuario.prestamos.length === 0 && (
                                    <p className="text-sm text-bosque/60">
                                        Este usuario no tiene préstamos registrados.
                                    </p>
                                )}

                                <div className="space-y-4">
                                    {usuario.prestamos.map((prestamo) => (
                                        <div
                                            key={prestamo.id}
                                            className="rounded-xl bg-crema p-4"
                                        >
                                            <div className="flex flex-wrap items-start justify-between gap-3">
                                                <div>
                                                    <h4 className="font-heading text-lg font-bold text-bosque">
                                                        {prestamo.libro?.titulo ?? 'Libro no encontrado'}
                                                    </h4>

                                                    <p className="mt-1 text-sm text-bosque/70">
                                                        {prestamo.libro?.autor ?? 'Autor desconocido'}
                                                    </p>
                                                </div>

                                                <span
                                                    className={`rounded-full px-3 py-1 text-xs font-semibold ${prestamo.estado === 'activo'
                                                            ? 'bg-oliva/20 text-bosque'
                                                            : 'bg-bosque/10 text-bosque/70'
                                                        }`}
                                                >
                                                    {prestamo.estado === 'activo'
                                                        ? 'Activo'
                                                        : 'Devuelto'}
                                                </span>
                                            </div>

                                            <p className="mt-3 text-xs text-bosque/60">
                                                ISBN: {prestamo.libro?.isbn ?? 'No disponible'}
                                            </p>

                                            <dl className="mt-4 space-y-2 border-t border-oliva/20 pt-4 text-sm">
                                                <div className="flex justify-between gap-3">
                                                    <dt className="text-bosque/70">
                                                        Fecha de préstamo
                                                    </dt>

                                                    <dd className="font-medium text-bosque">
                                                        {formatearFecha(prestamo.fechaPrestamo)}
                                                    </dd>
                                                </div>

                                                <div className="flex justify-between gap-3">
                                                    <dt className="text-bosque/70">
                                                        Devolución prevista
                                                    </dt>

                                                    <dd className="font-medium text-bosque">
                                                        {formatearFecha(prestamo.fechaDevolucionPrevista)}
                                                    </dd>
                                                </div>

                                                {prestamo.estado === 'devuelto' && (
                                                    <div className="flex justify-between gap-3">
                                                        <dt className="text-bosque/70">
                                                            Devolución real
                                                        </dt>

                                                        <dd className="font-medium text-bosque">
                                                            {formatearFecha(prestamo.fechaDevolucionReal)}
                                                        </dd>
                                                    </div>
                                                )}
                                            </dl>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </article>
                    ))}
                </section>
            )}
        </main>
    )
}

export default Usuarios
