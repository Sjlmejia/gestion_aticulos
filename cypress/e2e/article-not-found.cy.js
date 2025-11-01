describe('Detalle de artículo inexistente', () => {
  it('muestra error 404', () => {
    cy.visit('/articles/99999')

    cy.contains(/no encontrado/i, { timeout: 10000 }).should('be.visible')

    cy.get('div[class*="bg-(--color-error)"]').should('exist')
    cy.contains('Error:').should('be.visible')
  })
})
