
import { render, screen, fireEvent } from '@testing-library/react'
import PortadaLibro from './PortadaLibro'

describe('PortadaLibro', () => {
    test('muestra la imagen del libro con su título', () => {
        render(
            <PortadaLibro
                isbn="9788445070376"
                titulo="El hobbit"
            />
        )

        const portada = screen.getByRole('img', {
            name: 'Portada de El hobbit',
        })

        expect(portada).toBeInTheDocument()

        expect(portada).toHaveAttribute(
            'src',
            'https://covers.openlibrary.org/b/isbn/9788445070376-M.jpg?default=false'
        )
    })

    test('muestra una portada alternativa si la imagen falla', () => {
        render(
            <PortadaLibro
                isbn="9788445070376"
                titulo="El hobbit"
            />
        )

        const portada = screen.getByRole('img', {
            name: 'Portada de El hobbit',
        })

        fireEvent.error(portada)

        expect(
            screen.getByRole('img', {
                name: 'Portada no disponible para El hobbit',
            })
        ).toBeInTheDocument()

        expect(
            screen.getByText('El hobbit')
        ).toBeInTheDocument()
    })
})
