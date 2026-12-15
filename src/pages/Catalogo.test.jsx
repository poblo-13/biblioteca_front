
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Provider } from 'react-redux'
import { configureStore } from '@reduxjs/toolkit'

import Catalogo from './Catalogo'
import bibliotecaReducer from '../store/bibliotecaSlice'
import { obtenerLibros } from '../services/librosApi'

// Simulamos el servicio REST para controlar sus respuestas
jest.mock('../services/librosApi', () => ({
    obtenerLibros: jest.fn(),
}))

// Creamos 11 novelas y 1 libro de fantasía para probar el límite
const librosPrueba = [
    ...Array.from({ length: 11 }, (_, i) => ({
        id: i + 1,
        titulo: `Novela ${i + 1}`,
        autor: 'Autor de prueba',
        isbn: `97800000000${String(i + 1).padStart(2, '0')}`,
        genero: 'Novela',
        copiasTotales: 5,
        copiasPrestadas: 1,
        copiasDisponibles: 4,
        usuariosConPrestamo: [],
    })),
    {
        id: 12,
        titulo: 'Libro de fantasía',
        autor: 'Autora de prueba',
        isbn: '9780000000012',
        genero: 'Fantasía',
        copiasTotales: 3,
        copiasPrestadas: 0,
        copiasDisponibles: 3,
        usuariosConPrestamo: [],
    },
]

// Renderizamos el componente con una tienda Redux independiente
function renderCatalogo() {
    const store = configureStore({
        reducer: {
            biblioteca: bibliotecaReducer,
        },
    })

    return render(
        <Provider store={store}>
            <Catalogo />
        </Provider>
    )
}

describe('Catalogo', () => {
    beforeEach(() => {
        obtenerLibros.mockReset()
        obtenerLibros.mockResolvedValue(librosPrueba)
    })

    test('muestra los libros recibidos desde REST', async () => {
        renderCatalogo()

        expect(
            await screen.findByRole('heading', {
                name: 'Novela 1',
            })
        ).toBeInTheDocument()

        expect(
            screen.getByRole('heading', {
                name: 'Libro de fantasía',
            })
        ).toBeInTheDocument()

        expect(obtenerLibros).toHaveBeenCalledTimes(1)
    })

    test('filtra los libros por género usando Redux', async () => {
        const usuario = userEvent.setup()

        renderCatalogo()

        await screen.findByRole('heading', {
            name: 'Libro de fantasía',
        })

        await usuario.selectOptions(
            screen.getByLabelText('Filtrar por género:'),
            'Fantasía'
        )

        expect(
            screen.getByRole('heading', {
                name: 'Libro de fantasía',
            })
        ).toBeInTheDocument()

        expect(
            screen.queryByRole('heading', {
                name: 'Novela 1',
            })
        ).not.toBeInTheDocument()
    })

    test('muestra como máximo 10 libros por género', async () => {
        const usuario = userEvent.setup()

        renderCatalogo()

        await screen.findByRole('heading', {
            name: 'Novela 1',
        })

        await usuario.selectOptions(
            screen.getByLabelText('Filtrar por género:'),
            'Novela'
        )

        const listado = screen.getByRole('region', {
            name: 'Listado de libros',
        })

        expect(
            within(listado).getAllByRole('article')
        ).toHaveLength(10)

        expect(
            screen.queryByRole('heading', {
                name: 'Novela 11',
            })
        ).not.toBeInTheDocument()
    })

    test('muestra un mensaje si falla la API REST', async () => {
        obtenerLibros.mockRejectedValue(
            new Error('Error de conexión')
        )

        renderCatalogo()

        expect(
            await screen.findByRole('alert')
        ).toHaveTextContent(
            'No fue posible cargar los libros.'
        )
    })
})
