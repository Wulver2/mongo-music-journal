describe("logged-in user navigation bar", () => {
    
})

describe("guest user navigation bar", () => {
    //should be missing settings and favorites page
    it("has login", () => {
        cy.get("[data-cy='nav-login']").should.exist('exist')
    })
    it("has registration", () => {
        cy.get("[data-cy='nav-register']").should.exist('exist')
    })
    it("does not have logout", () => {
        cy.get("[data-cy='logout']").should.exist('not.exist')
    })
})