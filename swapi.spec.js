const request = require('supertest');

test('', async () => {
  // https://swapi.dev/api
  // /people/1

  const resposta = await request('https://swapi.info/api').get('/people/1');

  // Agora a resposta não será undefined, pois o 'await' fez o código esperar
  console.log(resposta.status);
  console.log(resposta.body);
});