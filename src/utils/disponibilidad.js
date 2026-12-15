
export function calcularDisponibilidad(libro, prestamos) {
    const copiasPrestadas = prestamos.filter(
        (prestamo) =>
            prestamo.libroId === libro.id &&
            prestamo.estado === 'activo'
    ).length

    const copiasDisponibles =
        libro.copiasTotales - copiasPrestadas

    return {
        copiasPrestadas,
        copiasDisponibles,
    }
}
