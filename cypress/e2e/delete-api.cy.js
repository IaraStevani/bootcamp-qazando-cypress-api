/// <reference types="cypress" />

describe('Deletar dispositivo', () => {
    it('Deletar um dispositivo específico', () => {
        const body = {
            "name": "Novo Dispositivo QAzando",
            "data": {
                "year": 2019,
                "price": 1849.99,
                "CPU model": "Intel Core i9",
                "Hard disk size": "1 TB"
            }
        };
        cy.cadastrarDispositivo(body).then((response_post) => {
            expect(response_post.status).equal(200);
            const id = response_post.body.id;
                cy.deletarDispositivo(id).then((response_del) => {
                    expect(response_del.status).equal(200);
                    expect(response_del.body.message).equal(`Object with id = ${id} has been deleted.`);
                });
        });
    });

    it('Deletar um dispositivo inexistente', () => {
        const id_inexistente = "QAzando";
        cy.deletarDispositivo(id_inexistente).then((response_del) => {
            expect([404, 405]).to.include(response_del.status);
            expect(response_del.body.error).to.be.a('string').and.not.empty;
        });
    });

    it('Deletar um dispositivo reservado', () => {
        cy.deletarDispositivo('7').then((response_del) => {
            expect(response_del.status).equal(405);
            expect(response_del.body.error)
                .equal("7 is a reserved id and the data object of it cannot be deleted. You can create your own new object via POST request and try to send a DELETE request with new generated object id.");
        });
    });
});