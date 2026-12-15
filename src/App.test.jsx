
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import App from './App'

// Simulamos las páginas para probar solamente las rutas.
jest.mock('./pages/Inicio', () => ({
    __esModule: true,
    default: () => 'Contenido de Inicio',
}))

jest.mock('./pages/Catalogo', () => ({
    __esModule: true,
    default: () => 'Contenido de Catálogo',
}))

jest.mock('./pages/Usuarios', () => ({
    __esModule: true,
    default: () => 'Contenido de Usuarios',
}))

jest.mock('./pages/Prestamos', () => ({
    __esModule: true,
    default: () => 'Contenido de Préstamos',
}))

function renderizarRuta(ruta) {
    return render(
        <MemoryRouter initialEntries={[ruta]}>
            <App />
        </MemoryRouter>
    )
}

describe('Rutas de la aplicación', () => {
    test('muestra Inicio en la ruta principal', () => {
        renderizarRuta('/')

        expect(
            screen.getByText('Contenido de Inicio')
        ).toBeInTheDocument()
    })

    test('muestra Catálogo en /catalogo', () => {
        renderizarRuta('/catalogo')

        expect(
            screen.getByText('Contenido de Catálogo')
        ).toBeInTheDocument()
    })

    test('muestra Usuarios en /usuarios', () => {
        renderizarRuta('/usuarios')

        expect(
            screen.getByText('Contenido de Usuarios')
        ).toBeInTheDocument()
    })

    test('muestra Préstamos en /prestamos', () => {
        renderizarRuta('/prestamos')

        expect(
            screen.getByText('Contenido de Préstamos')
        ).toBeInTheDocument()
    })
})
