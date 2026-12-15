
describe('Lecturas para Todos - E2E', () => {
    it('permite navegar desde Inicio hasta el Catálogo', () => {
        cy.visit('/')

        cy.contains('a', 'Catálogo').click()

        cy.location('pathname').should('eq', '/catalogo')

        cy.get(
            'section[aria-label="Listado de libros"] article'
        ).should('have.length', 23)
    })

    it('filtra por Fantasía y conserva el filtro al navegar', () => {
        cy.visit('/catalogo')

        cy.get(
            'section[aria-label="Listado de libros"] article'
        ).should('have.length', 23)

        cy.get('select').select('Fantasía')

        cy.get(
            'section[aria-label="Listado de libros"] article'
        ).should('have.length', 5)

        cy.contains('h2', 'El hobbit').should('be.visible')

        cy.contains('a', 'Usuarios').click()

        cy.location('pathname').should('eq', '/usuarios')

        cy.contains('a', 'Catálogo').click()

        cy.get('select').should('have.value', 'Fantasía')
    })

    it('muestra los usuarios y sus libros prestados', () => {
        cy.visit('/usuarios')

        cy.contains('Sofía Martínez').should('be.visible')

        cy.contains('Cien años de soledad')
            .should('be.visible')

        cy.contains('Breve historia del tiempo')
            .should('be.visible')
    })

    it('muestra el historial y los indicadores de préstamos', () => {
        cy.visit('/prestamos')

        cy.contains('h1', 'Préstamos de libros')
            .should('be.visible')

        cy.get('section[aria-label="Resumen de préstamos"]')
            .within(() => {
                cy.contains('Total de préstamos')
                    .parent()
                    .should('contain', '7')

                cy.contains('Préstamos activos')
                    .parent()
                    .should('contain', '5')

                cy.contains('Libros devueltos')
                    .parent()
                    .should('contain', '2')
            })

        cy.get('section[aria-label="Historial de préstamos"] article')
            .should('have.length', 7)
    })

    it('respeta el máximo de 10 libros por género', () => {
        cy.visit('/catalogo')

        cy.get('select').select('Novela')

        cy.get(
            'section[aria-label="Listado de libros"] article'
        ).should('have.length', 10)

        cy.get('select').select('Ciencia')

        cy.get(
            'section[aria-label="Listado de libros"] article'
        ).should('have.length', 4)

        cy.get('select').select('Todos')

        cy.get(
            'section[aria-label="Listado de libros"] article'
        ).should('have.length', 23)
    })

    it('permite navegar correctamente desde un celular', () => {
        cy.viewport(390, 844)

        cy.visit('/')

        cy.contains('a', 'Catálogo')
            .should('be.visible')
            .click()

        cy.location('pathname')
            .should('eq', '/catalogo')

        cy.get('select')
            .should('be.visible')
            .select('Fantasía')

        cy.get(
            'section[aria-label="Listado de libros"] article'
        ).should('have.length', 5)

        cy.contains('a', 'Préstamos')
            .should('be.visible')
            .click()

        cy.location('pathname')
            .should('eq', '/prestamos')

        cy.contains('h1', 'Préstamos de libros')
            .should('be.visible')
    })

})
