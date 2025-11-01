describe('Creación de artículo (flujo feliz)', () => {
  it('crea un artículo nuevo desde el listado y lo califica', () => {
    cy.visit('/')

    cy.get('[data-testid="open-form"]').should('be.visible').click()
    cy.get('[data-testid="title-input"]').should('be.visible')

    cy.get('[data-testid="title-input"]').type('Artículo Cypress')
    cy.get('[data-testid="content-input"]').type('Contenido de prueba Cypress')
    cy.get('[data-testid="category-select"]').select(1)

    cy.window().then((win) => {
      cy.stub(win, 'alert').as('alertStub')
    })

    cy.get('[data-testid="submit-article"]').click()

    cy.get('@alertStub', { timeout: 2000 }).should('be.called')

    cy.contains('Artículo Cypress', { timeout: 15000 }).should('be.visible')

    cy.contains('Artículo Cypress')
      .closest('div[class*="rounded-2xl"]')
      .as('card')

    cy.get('@card')
      .find('button[title*="favoritos"]')
      .click()

    cy.wait(1500)

    cy.get('@card')
      .find('button[aria-label="Calificar 5"]')
      .click()

    cy.wait(1500)

    cy.get('@card')
      .should('contain', '5/5')
  })
})
