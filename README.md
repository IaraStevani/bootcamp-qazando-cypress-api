# Testes Automatizados de API com Cypress e JavaScript

## Objetivo
Este projeto foi criado para mostrar aos alunos do bootcamp QAzando como automatizar testes de API utilizando Cypress e JavaScript (Módulo 17). O foco é ensinar boas práticas de automação, organização do código e uso de Custom Commands para facilitar a manutenção e reuso dos testes.

## Componentes do Projeto
- **Cypress**: Framework de automação utilizado para criar e executar os testes de API.
- **Custom Commands**: Comandos personalizados definidos em `cypress/support/commands.js` para abstrair operações repetitivas e tornar os testes mais limpos.
- **Estrutura de Pastas**:
  - `cypress/e2e/`: Contém os arquivos de testes para os métodos HTTP (GET, POST, PUT, DELETE).
  - `cypress/support/`: Inclui os Custom Commands e configurações globais dos testes.
  - `cypress/screenshots/`: Pasta gerada automaticamente para armazenar screenshots dos testes.
- **API Utilizada**: Os testes são implementados utilizando a API pública disponível em [restful-api.dev](https://restful-api.dev/).
- **package.json**: Todas as dependências do projeto estão listadas neste arquivo.

## Guia de Instalação e Execução

1. **Clone o repositório:**
   ```bash
   git clone https://github.com/IaraStevani/bootcamp-qazando-cypress-api.git
   cd bootcamp-qazando-cypress-api
   ```
2. **Instale as dependências:**
   ```bash
   npm install
   ```
3. **Execute os testes:**
   - Para rodar todos os testes em modo headless:
     ```bash
     npx cypress run
     ```
   - Para abrir o Cypress em modo interativo:
     ```bash
     npx cypress open
     ```

## Documentação dos Testes

Os testes estão organizados por método HTTP na pasta `cypress/e2e/`:
- **GET**: Valida a consulta de dados na API (`get-api.cy.js`).
- **POST**: Testa a criação de novos registros (`post-api.cy.js`).
- **PUT**: Verifica a atualização de registros existentes (`put-api.cy.js`).
- **DELETE**: Garante a remoção de registros (`delete-api.cy.js`).


## Custom Commands

Os Custom Commands estão definidos em `cypress/support/commands.js` e são utilizados para abstrair operações como requisições HTTP e validações de resposta. Isso torna os testes mais limpos, reutilizáveis e fáceis de manter.

Exemplo de Custom Command:
```javascript
Cypress.Commands.add('createItem', (payload) => {
  cy.request('POST', 'https://api.restful-api.dev/objects', payload)
})
```

Para utilizar um Custom Command em um teste:
```javascript
cy.createItem({ name: 'Novo objeto', data: { chave: 'valor' } })
```

## Contribuição
Sugestões de melhorias e dúvidas são bem-vindas!

---
Bootcamp QAzando | Automação de Testes de API com Cypress
