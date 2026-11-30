// TODO: will switch to using data-testid
describe('Registration', () => {
    beforeEach(() => {
        cy.visit('/register');
    });
    // one test for sucessful login (goes to dash board)
    // one for incorrect confirm password
    it(" displays error when user enters incorrect confirm password", () => {
        //email
        cy.get("#email").type("register@example.com");
        cy.get("#username").type("registerTest");
        cy.get("#password").type("password123");
        cy.get("#confirmPassword").type("123password");
        cy.get('#regiButton').click()
        cy.url().should('eq', 'http://localhost:5173/register')
        cy.get("#matchError").should('contain', "Passwords do not match");
    })
    it("goes to home page when user successfully registers", () => {
        cy.get("#email").type("register@example.com");
        cy.get("#username").type("registerTest");
        cy.get("#password").type("password123");
        cy.get("#confirmPassword").type("password123");
        cy.get('#regiButton').click()
        cy.url().should('eq', 'http://localhost:5173/')
        // should put this in another test in case it breaks 
        cy.get('[data-cy="settings"]').click()
        cy.url().should('eq', 'http://localhost:5173/settings')
        cy.get('[data-cy="deleteAcc"]').click();
        cy.url().should('eq', 'http://localhost:5173/')
    })
    // delete user so that test can be used again -> have to add delete user route

    it("tests when user email in use already", () => {
        cy.get("#email").type("inuse@example.com");
        cy.get("#username").type("inuse");
        cy.get("#password").type("123");
        cy.get("#confirmPassword").type("123");
        cy.get("#regiButton").click();
        cy.url().should('eq', 'http://localhost:5173/register');
        // should display email in use error
    })
    /*
    it("displays missing field if a field is left empty", () => {
        cy.get("regiButton").click();
        cy.url().should('eq', 'http://localhost:5173/register');
        cy.get('[data-testid="errorMess"]').should('eq', 'Field(s) missing');
    })
        */
})