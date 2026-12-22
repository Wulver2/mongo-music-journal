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
});

// need to log in before
describe("logged-in user navigation bar", () => {
    beforeEach("login", () => {
        cy.visit("/login");
        cy.get("[data-cy='email']").type("test@example.com");
        cy.get("[data-cy='password']").type("password");
        cy.get("[data-cy='submit']").click();
    });

    it("does not have login", () => {
        cy.get("[data-cy='nav-login']").should.exist('not.exist')
    })
    it("does not have registration", () => {
        cy.get("[data-cy='nav-register']").should.exist('not.exist')
    })
    it("has logout", () => {
        cy.get("[data-cy='logout']").should.exist('exist')
    })
})