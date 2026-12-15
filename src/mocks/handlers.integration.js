import { setupServer } from 'msw/node'
import { print } from 'graphql'
import { handlers } from './handlers'
import { OBTENER_USUARIOS } from '../graphql/queries'

import {
    beforeAll,
    afterAll,
    afterEach,
    describe,
    test,
    expect,
} from 'vitest'

const server = setupServer(...handlers)

beforeAll(() => {
    server.listen({ onUnhandledRequest: 'error' })
})

afterEach(() => {
    server.resetHandlers()
})

afterAll(() => {
    server.close()
})

describe('Backend simulado con MSW', () => {
    test('REST entrega los libros con su disponibilidad', async () => {
        const respuesta = await fetch(
            'http://localhost/api/libros'
        )

        const libros = await respuesta.json()

        expect(respuesta.status).toBe(200)
        expect(libros).toHaveLength(24)

        const libro = libros.find((item) => item.id === 1)

        expect(libro).toMatchObject({
            copiasTotales: 5,
            copiasPrestadas: 2,
            copiasDisponibles: 3,
        })

        expect(libro.usuariosConPrestamo).toHaveLength(2)
    })

    test('GraphQL entrega usuarios con sus préstamos y libros', async () => {
        const respuesta = await fetch(
            'http://localhost/graphql',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    query: print(OBTENER_USUARIOS),
                }),
            }
        )

        const resultado = await respuesta.json()

        expect(respuesta.status).toBe(200)
        expect(resultado.errors).toBeUndefined()
        expect(resultado.data.usuarios).toHaveLength(6)

        const usuariosConPrestamos = resultado.data.usuarios.filter(
            (usuario) => usuario.prestamos.length > 0
        )

        expect(usuariosConPrestamos.length).toBeGreaterThan(0)

        const primerPrestamo = usuariosConPrestamos[0].prestamos[0]

        expect(primerPrestamo).toHaveProperty('estado')
        expect(primerPrestamo).toHaveProperty(
            'fechaDevolucionPrevista'
        )

        expect(primerPrestamo.libro).toHaveProperty('titulo')
        expect(primerPrestamo.libro).toHaveProperty('autor')
        expect(primerPrestamo.libro).toHaveProperty('isbn')
    })
})
