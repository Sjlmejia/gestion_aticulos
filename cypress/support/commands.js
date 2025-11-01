Cypress.Commands.add('resetDb', () => {
  cy.clearLocalStorage()
})

Cypress.Commands.add('byTestId', (id) => cy.get(`[data-testid="${id}"]`))
