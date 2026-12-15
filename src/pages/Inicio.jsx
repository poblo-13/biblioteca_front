
function Inicio() {
    return (
        <main className="mx-auto max-w-6xl px-6 py-12">
            {/* Bienvenida */}
            <section className="rounded-3xl bg-bosque px-8 py-14 text-blanco md:px-14">
                <span className="text-sm font-semibold tracking-widest text-oliva uppercase">
                    Bienvenido a nuestra biblioteca
                </span>

                <h1 className="mt-5 max-w-2xl font-heading text-4xl font-bold md:text-5xl">
                    Cada libro tiene una historia que compartir.
                </h1>

                <p className="mt-6 max-w-xl text-lg leading-relaxed text-crema/85">
                    Explora nuestra colección, descubre nuevos títulos
                    y consulta la disponibilidad de tus libros favoritos.
                </p>
            </section>

            {/* Secciones */}
            <section className="mt-12">
                <h2 className="font-heading text-3xl font-bold text-bosque">
                    Explora nuestra biblioteca
                </h2>

                <div className="mt-6 grid gap-6 md:grid-cols-2">
                    <article className="rounded-2xl border border-oliva/20 bg-blanco p-8">
                        <span className="text-4xl">📖</span>

                        <h3 className="mt-5 font-heading text-2xl font-bold text-bosque">
                            Catálogo de libros
                        </h3>

                        <p className="mt-3 leading-relaxed text-bosque/70">
                            Descubre nuestros libros, explora los géneros
                            literarios y revisa los ejemplares disponibles.
                        </p>
                    </article>

                    <article className="rounded-2xl border border-oliva/20 bg-blanco p-8">
                        <span className="text-4xl">👥</span>

                        <h3 className="mt-5 font-heading text-2xl font-bold text-bosque">
                            Usuarios y préstamos
                        </h3>

                        <p className="mt-3 leading-relaxed text-bosque/70">
                            Consulta los usuarios registrados y los libros
                            que actualmente tienen en préstamo.
                        </p>
                    </article>
                </div>
            </section>
        </main>
    )
}

export default Inicio
