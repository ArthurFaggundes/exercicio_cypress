
/// <reference types="cypress" />

describe('Testes para o Site de contatos', () => {
    // cy.visit('https://ebac-agenda-contatos-tan.vercel.app/')

    it('Deve adicionar um contato a lista', () => {
        cy.visit('https://ebac-agenda-contatos-tan.vercel.app/')
        cy.get('input[type="text"]').type("João Silva")
        cy.get('input[type="email"]').type("joaosilvaa12@gmail.com")
        cy.get('input[type="tel"]').type("54 987654321")
        cy.get('button[type="submit"]').click()
        cy.get('h2').first().should('have.text', "4 contatos na agenda")
    })

    it('Deve editar o primeiro contato', () => {
        cy.visit('https://ebac-agenda-contatos-tan.vercel.app/')
        cy.get('.edit').first().click()
        cy.get('input[type="text"]').clear().type("Gian souza")
        cy.get('input[type="email"]').clear().type("gian1234souza@ebac.com.br")
        cy.get('input[type="tel"]').clear().type("1198765432")
        cy.get('button[type="submit"]').click()
        cy.get(':nth-child(2) > .sc-dmqHEX > .sc-eDDNvR > :nth-child(1)').should('have.text', "Gian souza")
    })

        it('Deve excluir o contato criado (João)', () => {
        cy.visit('https://ebac-agenda-contatos-tan.vercel.app/')
        cy.get('.delete').last().click()
        cy.get('h2').first().should('have.text', "3 contatos na agenda")
    })
})

//! inicialização =================================================

//// npm init --yes
//// npm i --save cypress@12.6.0
//// configurar o .json = "scripts": {"cypress": "cypress"}

// npm run cypress open -> Abre o navegador
// npm run cypress run -> Roda no terminal

// npm i --save mochawesome
// npm run cypress run --reporter mochawesome

//! queries =======================================================

// cy.get(“li”).first() pega o primeiro elemento da lista

// cy.get(“header”).find(“.logo”) pega o elemento dentro de outro

// cy.get(“li”).last() pega o ultimo elemento da lista

// cy.get(“.logo”).parent() pega o elemento pai (no caso o header)

//! açoes =========================================================

// cy.get(“#btn-enviar”).click() faz a ação de clique no mouse

// cy.get(“#github-user”).type(“ogiansouza”) faz a ação de digitar com o teclado

// cy.get(“#escolaridade”).select(“Ensino Superior”) faz a ação de selecionar em um select

// cy.get(“#termoscondicoes”).check() faz a ação de selecioanr um input radio