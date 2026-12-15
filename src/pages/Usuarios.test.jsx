
import { render, screen } from '@testing-library/react'
import { useQuery } from '@apollo/client/react'
import Usuarios from './Usuarios'

// Simulamos la respuesta de Apollo Client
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
]

describe('Usuarios', () => {
    beforeEach(() => {
        useQuery.mockReset()
    })

    test('muestra el mensaje de carga', () => {
        useQuery.mockReturnValue({
            loading: true,
            error: undefined,
            data: undefined,
        })

        render(<Usuarios />)

        expect(
            screen.getByRole('status')
        ).toHaveTextContent('Cargando usuarios...')
    })

    test('muestra un mensaje cuando falla GraphQL', () => {
        useQuery.mockReturnValue({
            loading: false,
            error: new Error('Error de conexión'),
            data: undefined,
        })

        render(<Usuarios />)

        expect(
            screen.getByRole('alert')
        ).toHaveTextContent(
            'No fue posible cargar los usuarios.'
        )
    })

    test('muestra un mensaje cuando no existen usuarios', () => {
        useQuery.mockReturnValue({
            loading: false,
            error: undefined,
            data: { usuarios: [] },
        })

        render(<Usuarios />)

        expect(
            screen.getByText('No hay usuarios registrados.')
        ).toBeInTheDocument()
    })

    test('muestra los usuarios y sus préstamos', () => {
        useQuery.mockReturnValue({
            loading: false,
            error: undefined,
            data: { usuarios: usuariosPrueba },
        })

        render(<Usuarios />)

        expect(
            screen.getByRole('heading', {
                name: 'Sofía Martínez',
            })
        ).toBeInTheDocument()

        expect(
            screen.getByText('2 préstamo(s) registrados')
        ).toBeInTheDocument()

        expect(
            screen.getByRole('heading', {
                name: 'Cien años de soledad',
            })
        ).toBeInTheDocument()

        expect(
            screen.getByRole('heading', {
                name: 'Breve historia del tiempo',
            })
        ).toBeInTheDocument()

        expect(screen.getByText('Activo')).toBeInTheDocument()
        expect(screen.getByText('Devuelto')).toBeInTheDocument()
        expect(screen.getByText('28/11/2026')).toBeInTheDocument()
    })

    test('muestra usuarios sin préstamos registrados', () => {
        useQuery.mockReturnValue({
            loading: false,
            error: undefined,
            data: {
                usuarios: [
                    {
                        id: 2,
                        nombre: 'Diego Herrera',
                        prestamos: [],
                    },
                ],
            },
        })

        render(<Usuarios />)

        expect(
            screen.getByText(
                'Este usuario no tiene préstamos registrados.'
            )
        ).toBeInTheDocument()
    })
})
