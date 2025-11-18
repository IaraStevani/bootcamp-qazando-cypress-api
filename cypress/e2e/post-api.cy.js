/// <reference types="cypress" />

describe('Cadastro de dispositivo', () => {
    it('Cadastrar um dispositivo', () => {

        const dataAtual = new Date().toISOString().slice(0, 10)

        const body = {
            "name": "Novo Dispositivo QAzando",
            "data": {
                "year": 2019,
                "price": 1849.99,
                "CPU model": "Intel Core i9",
                "Hard disk size": "1 TB"
            }
        }

        cy.cadastrarDispositivo(body)
            .then((response) => {
                console.log(response)
                expect(response.status).equal(200)
                expect(response.body).not.empty

                expect(response.body.id).not.empty
                expect(response.body.id).string

                expect(response.body.name).not.empty
                expect(response.body.name).string
                expect(response.body.name).equal(body.name)

                expect(response.body.createdAt).not.empty
                expect(response.body.createdAt).string
                expect(response.body.createdAt.slice(0, 10)).equal(dataAtual)

                expect(response.body.data).not.empty

                expect(response.body.data.year).not.string
                expect(response.body.data.year).equal(2019)

                expect(response.body.data.price).not.string
                expect(response.body.data.price).equal(1849.99)

                expect(response.body.data['CPU model']).not.empty
                expect(response.body.data['CPU model']).equal('Intel Core i9')

                expect(response.body.data['Hard disk size']).not.empty
                expect(response.body.data['Hard disk size']).equal('1 TB')
            })
    })

    it('Cadastrar um dispositivo sem mandar dados', () => {

        cy.cadastrarDispositivo('')
            .then((response) => {
                console.log(response)
                expect(response.status).equal(400)
                expect(response.body.error)
                    .equal("400 Bad Request. If you are trying to create or update the data, potential issue is that you are sending incorrect body json or it is missing at all.")
            })
    })
})