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
