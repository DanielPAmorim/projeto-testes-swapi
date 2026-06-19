const request = require('supertest');

it('', () => {
  // Fazendo a requisição na API
  const resposta = request('https://swapi.dev/api').get('/people/1');

  console.log(resposta.body);
});