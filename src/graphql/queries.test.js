
import { print } from 'graphql'
import { OBTENER_USUARIOS } from './queries'

describe('Consultas GraphQL', () => {
    test('utiliza el nombre de operación ObtenerUsuarios', () => {
        const consulta = print(OBTENER_USUARIOS)

        expect(consulta).toContain(
            'query ObtenerUsuarios'
        )
    })

    test('solicita los usuarios y sus préstamos', () => {
        const consulta = print(OBTENER_USUARIOS)

        expect(consulta).toMatch(/\busuarios\b/)
        expect(consulta).toMatch(/\bnombre\b/)
        expect(consulta).toMatch(/\bprestamos\b/)
        expect(consulta).toMatch(/\bestado\b/)
        expect(consulta).toMatch(/\bfechaPrestamo\b/)
        expect(consulta).toMatch(
            /\bfechaDevolucionPrevista\b/
        )
        expect(consulta).toMatch(
            /\bfechaDevolucionReal\b/
        )
    })

    test('solicita la información bibliográfica', () => {
        const consulta = print(OBTENER_USUARIOS)

        expect(consulta).toMatch(/\blibro\b/)
        expect(consulta).toMatch(/\btitulo\b/)
        expect(consulta).toMatch(/\bautor\b/)
        expect(consulta).toMatch(/\bisbn\b/)
    })
})
