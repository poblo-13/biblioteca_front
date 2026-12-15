
import { useQuery } from '@apollo/client/react'
import { OBTENER_USUARIOS } from '../graphql/queries'

function formatearFecha(fecha) {
    if (!fecha) return 'Pendiente'

    return fecha.split('-').reverse().join('/')
}

function Prestamos() {
    const { data, loading, error } = useQuery(OBTENER_USUARIOS)

    // Relacionar cada préstamo con el nombre de su usuario
    const prestamos = (data?.usuarios ?? []).flatMap((usuario) =>
        usuario.prestamos.map((prestamo) => ({
            ...prestamo,
            nombreUsuario: usuario.nombre,
        }))
    )

    // Ordenar desde el préstamo más reciente
    const prestamosOrdenados = [...prestamos].sort((a, b) =>
        b.fechaPrestamo.localeCompare(a.fechaPrestamo)
    )

    const activos = prestamos.filter(
        (prestamo) => prestamo.estado === 'activo'
    ).length

    const devueltos = prestamos.filter(
        (prestamo) => prestamo.estado === 'devuelto'
    ).length

    return (
        <main className="mx-auto min-h-screen max-w-6xl px-6 py-12">
            {/* Encabezado */}
            <section className="mb-10">
                <span className="text-sm font-semibold tracking-widest text-oliva uppercase">
                    Registro de la biblioteca
                </span>

                <h1 className="mt-3 font-heading text-4xl font-bold text-bosque">
                    Préstamos de libros
                </h1>

                <p className="mt-4 text-bosque/70">
                    Consulta el historial de préstamos, sus responsables
                    y las fechas de devolución.
                </p>
            </section>

            {/* Estado de carga */}
            {loading && (
                <p role="status" className="text-bosque/70">
                    Cargando préstamos...
                </p>
            )}

            {/* Estado de error */}
            {error && (
                <div
                    role="alert"
                    className="rounded-xl border border-terracota bg-blanco p-5 text-bosque"
                >
                    No fue posible cargar los préstamos.
                </div>
            )}

            {!loading && !error && (
                <>
                    {/* Resumen */}
                    <section
                        aria-label="Resumen de préstamos"
                        className="mb-10 grid gap-4 sm:grid-cols-3"
                    >
                        {[
                            { titulo: 'Total de préstamos', cantidad: prestamos.length },
                            { titulo: 'Préstamos activos', cantidad: activos },
                            { titulo: 'Libros devueltos', cantidad: devueltos },
                        ].map((indicador) => (
                            <div
                                key={indicador.titulo}
                                className="rounded-2xl border border-oliva/20 bg-blanco p-6"
                            >
                                <p className="text-sm text-bosque/70">
                                    {indicador.titulo}
                                </p>

                                <p className="mt-3 font-heading text-4xl font-bold text-bosque">
                                    {indicador.cantidad}
                                </p>
                            </div>
                        ))}
                    </section>

                    {/* Sin préstamos */}
                    {prestamosOrdenados.length === 0 && (
                        <p className="text-bosque/70">
                            No hay préstamos registrados.
                        </p>
                    )}

                    {/* Listado */}
                    {prestamosOrdenados.length > 0 && (
                        <section
                            aria-label="Historial de préstamos"
                            className="grid gap-5 md:grid-cols-2"
                        >
                            {prestamosOrdenados.map((prestamo) => (
                                <article
                                    key={prestamo.id}
                                    className="rounded-2xl border border-oliva/20 bg-blanco p-6 shadow-sm"
                                >
                                    <div className="flex flex-wrap items-start justify-between gap-3">
                                        <div>
                                            <h2 className="font-heading text-2xl font-bold text-bosque">
                                                {prestamo.libro?.titulo ?? 'Libro no encontrado'}
                                            </h2>

                                            <p className="mt-2 text-sm text-bosque/70">
                                                {prestamo.libro?.autor ?? 'Autor desconocido'}
                                            </p>
                                        </div>

                                        <span
                                            className={`rounded-full px-3 py-1 text-xs font-semibold ${prestamo.estado === 'activo'
                                                    ? 'bg-oliva/20 text-bosque'
                                                    : 'bg-crema text-bosque/70'
                                                }`}
                                        >
                                            {prestamo.estado === 'activo'
                                                ? 'Activo'
                                                : 'Devuelto'}
                                        </span>
                                    </div>

                                    <p className="mt-4 text-xs text-bosque/60">
                                        ISBN: {prestamo.libro?.isbn ?? 'No disponible'}
                                    </p>

                                    <div className="mt-6 rounded-xl bg-crema p-4">
                                        <p className="text-xs font-semibold tracking-wide text-oliva uppercase">
                                            Usuario responsable
                                        </p>

                                        <p className="mt-2 font-semibold text-bosque">
                                            {prestamo.nombreUsuario}
                                        </p>
                                    </div>

                                    <dl className="mt-6 space-y-3 border-t border-oliva/20 pt-5 text-sm">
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
                                </article>
                            ))}
                        </section>
                    )}
                </>
            )}
        </main>
    )
}

export default Prestamos
