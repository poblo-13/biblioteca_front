
import { calcularDisponibilidad } from './disponibilidad'

describe('calcularDisponibilidad', () => {
    const libro = {
        id: 1,
        copiasTotales: 5,
    }

    test('calcula las copias disponibles sin préstamos', () => {
        const resultado = calcularDisponibilidad(libro, [])

        expect(resultado).toEqual({
            copiasPrestadas: 0,
            copiasDisponibles: 5,
        })
    })

    test('descuenta solamente los préstamos activos', () => {
        const prestamos = [
            { libroId: 1, estado: 'activo' },
            { libroId: 1, estado: 'activo' },
            { libroId: 1, estado: 'devuelto' },
            { libroId: 2, estado: 'activo' },
        ]

        const resultado = calcularDisponibilidad(libro, prestamos)

        expect(resultado).toEqual({
            copiasPrestadas: 2,
            copiasDisponibles: 3,
        })
    })

    test('no descuenta préstamos de otros libros', () => {
        const prestamos = [
            { libroId: 2, estado: 'activo' },
        ]

        const resultado = calcularDisponibilidad(libro, prestamos)

        expect(resultado.copiasDisponibles).toBe(5)
    })
})
