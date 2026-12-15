
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'

import Navbar from './Navbar'

describe('Navbar', () => {
    test('muestra los enlaces de navegación', () => {
        render(
            <MemoryRouter>
                <Navbar />
            </MemoryRouter>
        )

        const enlaces = [
            { nombre: /inicio/i, ruta: '/' },
            { nombre: /catálogo/i, ruta: '/catalogo' },
            { nombre: /usuarios/i, ruta: '/usuarios' },
            { nombre: /préstamos/i, ruta: '/prestamos' },
        ]

        enlaces.forEach(({ nombre, ruta }) => {
            expect(
                screen.getByRole('link', { name: nombre })
            ).toHaveAttribute('href', ruta)
        })
    })

    test('identifica la página activa', () => {
        render(
            <MemoryRouter initialEntries={['/catalogo']}>
                <Navbar />
            </MemoryRouter>
        )

        expect(
            screen.getByRole('link', { name: /catálogo/i })
        ).toHaveAttribute('aria-current', 'page')

        expect(
            screen.getByRole('link', { name: /inicio/i })
        ).not.toHaveAttribute('aria-current', 'page')
    })

    test('permite cambiar de página al seleccionar un enlace', async () => {
        const usuario = userEvent.setup()

        render(
            <MemoryRouter initialEntries={['/usuarios']}>
                <Navbar />
            </MemoryRouter>
        )

        const enlaceUsuarios = screen.getByRole('link', {
            name: /usuarios/i,
        })

        expect(enlaceUsuarios).toHaveAttribute(
            'aria-current',
            'page'
        )

        await usuario.click(
            screen.getByRole('link', { name: /préstamos/i })
        )

        expect(
            screen.getByRole('link', { name: /préstamos/i })
        ).toHaveAttribute('aria-current', 'page')

        expect(enlaceUsuarios).not.toHaveAttribute(
            'aria-current',
            'page'
        )
    })
})
