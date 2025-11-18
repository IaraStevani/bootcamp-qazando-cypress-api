/// <reference types="cypress" />

describe('Editar dispositivo', () => {
    it('Editar um dispositivo específico', () => {

        const dataAtual = new Date().toISOString().slice(0, 10)

        const body_cadastro = {
            "name": "Novo Dispositivo QAzando",
            "data": {
                "year": 2019,
                "price": 1849.99,
                "CPU model": "Intel Core i9",
                "Hard disk size": "1 TB"
            }
        }

        const body_edicao = {
            "name": "Celular da QAZANDO - Edit",
            "data": {
                "year": 2019,
                "price": 2049.99,
                "CPU model": "Intel Core i9",
                "Hard disk size": "1 TB",
                "color": "silver",
                "owner": "QAzando"
            }
        }

        // requisição POST
        cy.cadastrarDispositivo(body_cadastro)
            .then((response_post) => {
                expect(response_post.status).equal(200)
                expect(response_post.body.name).equal(body_cadastro.name)

                // PUT
                cy.request({
                    method: 'PUT',
                    url: `/objects/${response_post.body.id}`,
                    failOnStatusCode: false,
                    body: body_edicao
                }).as('putDeviceResult')

                // validações do PUT
                cy.get('@putDeviceResult').then((response_put) => {
                    expect(response_put.status).equal(200)
                    expect(response_put.body).not.empty

                    expect(response_put.body.id).not.empty
                    expect(response_put.body.id).string
                    expect(response_put.body.id).equal(response_post.body.id)

                    expect(response_put.body.name).not.empty
                    expect(response_put.body.name).string
                    expect(response_put.body.name).equal(body_edicao.name)

                    expect(response_put.body.updatedAt).not.empty
                    expect(response_put.body.updatedAt).string
                    expect(response_put.body.updatedAt.slice(0, 10)).equal(dataAtual)

                    expect(response_put.body.data).not.empty

                    expect(response_put.body.data.year).not.string
                    expect(response_put.body.data.year).equal(2019)

                    expect(response_put.body.data.price).not.string
                    expect(response_put.body.data.price).equal(2049.99)

                    expect(response_put.body.data['CPU model']).not.empty
                    expect(response_put.body.data['CPU model']).equal('Intel Core i9')

                    expect(response_put.body.data['Hard disk size']).not.empty
                    expect(response_put.body.data['Hard disk size']).equal('1 TB')

                    expect(response_put.body.data.color).not.empty
                    expect(response_put.body.data.color).string

                    expect(response_put.body.data.owner).not.empty
                    expect(response_put.body.data.owner).string
                })
            })
    })
})