const request = require("supertest");

test("Deve visualizar informações de cadastro, quando buscar por uma pessoa existente", async () => {
  const resposta = await request("https://swapi.info/api").get("/people/1");

  expect(resposta.status).toBe(200);

  expect(resposta.body.films).toBeDefined();

  expect(resposta.body.vehicles.length).toBeGreaterThan(0);

  expect(resposta.body.name).toBe("Luke Skywalker");
});

test("Deve receber uma mensagem de erro, quando buscar por uma pessoa inexistente", async () => {
    const resposta = await request('https://swapi.info/api').get('/people/9999');
  
  expect(resposta.status).toBe(404);
});

// ==========================================
// 10 TESTES EXTRAS (RECOMENDAÇÃO PRÁTICA)
// ==========================================

// 1. Teste de Planeta Específico
test('Deve retornar os dados do planeta Tatooine na rota /planets/1', async () => {
  const resposta = await request('https://swapi.info/api').get('/planets/1');
  
  expect(resposta.status).toBe(200);
  expect(resposta.body.name).toBe('Tatooine');
  expect(resposta.body.climate).toBeDefined();
});

// 2. Teste de Nave Espacial (Starships)
test('Deve retornar a nave Death Star na rota /starships/9', async () => {
  const resposta = await request('https://swapi.info/api').get('/starships/9');
  
  expect(resposta.status).toBe(200);
  expect(resposta.body.name).toBe('Death Star');
  expect(resposta.body.model).toBe('DS-1 Orbital Battle Station');
});

// 3. Teste de Filmes (Films)
test('Deve retornar o filme "A New Hope" na rota /films/1', async () => {
  const resposta = await request('https://swapi.info/api').get('/films/1');
  
  expect(resposta.status).toBe(200);
  expect(resposta.body.title).toBe('A New Hope');
  expect(resposta.body.episode_id).toBe(4);
});

// 4. Teste de Rota Inexistente (Heroes)
test('Deve retornar erro 404 ao tentar acessar rota inexistente /heroes', async () => {
  const resposta = await request('https://swapi.info/api').get('/heroes');
  
  expect(resposta.status).toBe(404);
});

// 5. Teste de Espécies (Species)
test('Deve retornar a espécie Wookiee na rota /species/3', async () => {
  const resposta = await request('https://swapi.info/api').get('/species/3');
  
  expect(resposta.status).toBe(200);
  expect(resposta.body.name).toBe('Wookie');
  expect(resposta.body.classification).toBe('mammal');
});

// 6. Teste de Veículos (Vehicles)
test('Deve retornar o veículo Sand Crawler na rota /vehicles/4', async () => {
  const resposta = await request('https://swapi.info/api').get('/vehicles/4');
  
  expect(resposta.status).toBe(200);
  expect(resposta.body.name).toBe('Sand Crawler');
  expect(resposta.body.vehicle_class).toBe('wheeled');
});

// 7. Teste de Listagem Geral (Array de Planetas)
test('Deve retornar uma lista com vários planetas na rota principal /planets', async () => {
  const resposta = await request('https://swapi.info/api').get('/planets');
  
  expect(resposta.status).toBe(200);
  // Como é uma listagem, deve ter a propriedade 'results' que é um Array (ou o próprio corpo ser um array, dependendo da API)
  expect(Array.isArray(resposta.body)).toBe(true); 
  expect(resposta.body.length).toBeGreaterThan(0);
});

// 8. Teste de Outro Personagem
test('Deve retornar os dados do C-3PO na rota /people/2', async () => {
  const resposta = await request('https://swapi.info/api').get('/people/2');
  
  expect(resposta.status).toBe(200);
  expect(resposta.body.name).toBe('C-3PO');
  expect(resposta.body.height).toBe('167');
});

// 9. Teste de Propriedades de uma Nave
test('Deve validar que a Millennium Falcon tem Hyperdrive Rating', async () => {
  const resposta = await request('https://swapi.info/api').get('/starships/10');
  
  expect(resposta.status).toBe(200);
  expect(resposta.body.name).toBe('Millennium Falcon');
  expect(resposta.body.hyperdrive_rating).toBeDefined();
});

// 10. Teste de Rota Inválida dentro de um recurso válido
test('Deve retornar 404 ao buscar um planeta com ID absurdo', async () => {
  const resposta = await request('https://swapi.info/api').get('/planets/99999');
  
  expect(resposta.status).toBe(404);
});