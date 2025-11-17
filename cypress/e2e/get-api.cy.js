/// <reference types="cypress" />

describe('Buscar dispositivos', () => {
    it('Buscar um dispositivo específico', () => {

        const deviceId = '7'

        // requisição GET
        cy.request({
            method: 'GET',
            url: `https://api.restful-api.dev/objects/${deviceId}`,
            failOnStatusCode: false
        }).as('getDeviceResult')

        // validações
        cy.get('@getDeviceResult')
            .then((response) => {
                console.log(response)
                expect(response.status).equal(200)
                expect(response.body.id).equal(deviceId)
                expect(response.body.name).equal('Apple MacBook Pro 16')
                expect(response.body).not.empty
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
})