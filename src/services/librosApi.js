
export async function obtenerLibros() {
    const respuesta = await fetch(
        `${import.meta.env.BASE_URL}api/libros`
    )

    if (!respuesta.ok) {
        throw new Error('No se pudo obtener el catálogo de libros')
    }

    return respuesta.json()
}
