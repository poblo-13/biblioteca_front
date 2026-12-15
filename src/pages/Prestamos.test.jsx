
import { render, screen, within } from '@testing-library/react'
import { useQuery } from '@apollo/client/react'
import Prestamos from './Prestamos'

// Simular las respuestas de Apollo Client
jest.mock('@apollo/client/react', () => ({
    useQuery: jest.fn(),
}))

jest.mock('../graphql/queries', () => ({
    OBTENER_USUARIOS: {},
}))

const usuariosPrueba = [
    {
        id: 1,
        nombre: 'Sofía Martínez',
        prestamos: [
            {
                id: 1,
                estado: 'activo',
                fechaPrestamo: '2026-12-02',
                fechaDevolucionPrevista: '2026-12-23',
                fechaDevolucionReal: null,
                libro: {
                    id: 1,
                    titulo: 'Cien años de soledad',
                    autor: 'Gabriel García Márquez',
                    isbn: '9788447306190',
                },
            },
            {
                id: 7,
                estado: 'devuelto',
                fechaPrestamo: '2026-11-11',
                fechaDevolucionPrevista: '2026-12-02',
                fechaDevolucionReal: '2026-11-28',
                libro: {
                    id: 3,
                    titulo: 'Breve historia del tiempo',
                    autor: 'Stephen Hawking',
                    isbn: '9789684063563',
                },
            },
        ],
    },
    {
        id: 2,
        nombre: 'Diego Herrera',
        prestamos: [
            {
                id: 2,
                estado: 'activo',
                fechaPrestamo: '2026-12-05',
                fechaDevolucionPrevista: '2026-12-26',
                fechaDevolucionReal: null,
                libro: {
                    id: 2,
                    titulo: 'El hobbit',
                    autor: 'J. R. R. Tolkien',
                    isbn: '9788445070376',
                },
            },
        ],
    },
]

function responderConUsuarios(usuarios) {
    useQuery.mockReturnValue({
        loading: false,
        error: undefined,
        data: { usuarios },
    })
}

describe('Prestamos', () => {
    beforeEach(() => {
        useQuery.mockReset()
    })

    test('muestra el estado de carga', () => {
        useQuery.mockReturnValue({
            loading: true,
            error: undefined,
            data: undefined,
        })

        render(<Prestamos />)

        expect(
            screen.getByRole('status')
        ).toHaveTextContent('Cargando préstamos...')
    })

    test('muestra un error cuando falla GraphQL', () => {
        useQuery.mockReturnValue({
            loading: false,
            error: new Error('Error de conexión'),
            data: undefined,
        })

        render(<Prestamos />)

        expect(
            screen.getByRole('alert')
        ).toHaveTextContent(
            'No fue posible cargar los préstamos.'
        )
    })

    test('muestra un mensaje cuando no existen préstamos', () => {
        responderConUsuarios([])

        render(<Prestamos />)

        expect(
            screen.getByText('No hay préstamos registrados.')
        ).toBeInTheDocument()
    })

    test('calcula correctamente los indicadores', () => {
        responderConUsuarios(usuariosPrueba)

        render(<Prestamos />)

        const resumen = screen.getByRole('region', {
            name: 'Resumen de préstamos',
        })

        expect(
            within(resumen).getByText('Total de préstamos').parentElement
        ).toHaveTextContent('3')

        expect(
            within(resumen).getByText('Préstamos activos').parentElement
        ).toHaveTextContent('2')

        expect(
            within(resumen).getByText('Libros devueltos').parentElement
        ).toHaveTextContent('1')
    })

    test('muestra los libros, usuarios y fechas', () => {
        responderConUsuarios(usuariosPrueba)

        render(<Prestamos />)

        expect(
            screen.getByRole('heading', {
                name: 'Cien años de soledad',
            })
        ).toBeInTheDocument()

        expect(
            screen.getAllByText('Sofía Martínez', { exact: true })
        ).toHaveLength(2)

        expect(
            screen.getByText('Diego Herrera')
        ).toBeInTheDocument()

        expect(
            screen.getByText('28/11/2026')
        ).toBeInTheDocument()

        expect(screen.getAllByText('Activo')).toHaveLength(2)
        expect(screen.getByText('Devuelto')).toBeInTheDocument()
    })

    test('ordena los préstamos desde el más reciente', () => {
        responderConUsuarios(usuariosPrueba)

        render(<Prestamos />)

        const historial = screen.getByRole('region', {
            name: 'Historial de préstamos',
        })

        const titulos = within(historial)
            .getAllByRole('heading', { level: 2 })
            .map((elemento) => elemento.textContent)

        expect(titulos).toEqual([
            'El hobbit',
            'Cien años de soledad',
            'Breve historia del tiempo',
        ])
    })

    test('maneja préstamos con información de libro faltante', () => {
        responderConUsuarios([
            {
                id: 3,
                nombre: 'Camila Rojas',
                prestamos: [
                    {
                        id: 10,
                        estado: 'activo',
                        fechaPrestamo: '2026-12-10',
                        fechaDevolucionPrevista: '2026-12-30',
                        fechaDevolucionReal: null,
                        libro: null,
                    },
                ],
            },
        ])

        render(<Prestamos />)

        expect(
            screen.getByText('Libro no encontrado')
        ).toBeInTheDocument()

        expect(
            screen.getByText('Autor desconocido')
        ).toBeInTheDocument()

        expect(
            screen.getByText('ISBN: No disponible')
        ).toBeInTheDocument()
    })
})
