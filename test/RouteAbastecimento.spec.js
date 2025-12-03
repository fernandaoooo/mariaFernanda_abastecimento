//Importações das bibliotecas
const {test, expect, describe} = require ('@jest/globals');
const request =  require ("supertest");
const { faker } = require("@faker-js/faker/locale/pt_BR");
//Carrega as variaveis para o projeto
require('dotenv').config();
//Organiza os testes em um bloco
describe("Teste de Integração - Abastecimentos Frotas", () => {
    const BASE_URL = process.env.API_BASE_URL;
    const API_USER_ADMIN = process.env.API_USER_ADMIN;
    const API_USER_MOTORISTA = process.env.API_USER_MOTORISTA;
    const API_PASS = process.env.API_PASS;
    const req = request(BASE_URL);
    let token;
    let abastecimentoId;
    let abastecimentoVeiculo;
    let abastecimentoData;
    let abastecimentoReserva;
//Caso de teste PASSOU
    test("Deve Autenticar na API - Usando o ADMIN", async () => {
        const dados = await req
        .post('/login')
        .send({
            credencial:API_USER_ADMIN,
            senha:API_PASS
        })
        .set('Accept','application/json');
        //Afirmação de que o status da resposta deve ser 200
        expect(dados.status).toBe(200);
        //Afirmo que na resposta esteja definado o token
        expect(dados.body.data.token).toBeDefined();
        //Armazena o token da resposta na variavel token
        token = dados.body?.data?.token;
        //console.log(token);
        //console.log("Status Login",dados.status, '\nLogin Body:',dados.body);
    });
        //PASSOU
    test("Deve retornar uma lista de abastecimentos", async () => {
        const resposta = await req 
        .get("/abastecimentos")
        .set('Accept','application/json')
        .set("Authorization",`Bearer ${token}`)
        .expect(200);
        expect(resposta.status).toBe(200);
        abastecimentoId = resposta.body.data[0]._id
         //console.log(resposta.body.data[0]._id);
    });

    test("Deve retornar um abastecimento com base no id", async () => {
        const resposta = await req 
        .get(`/abastecimentos/${abastecimentoId}`)
        .set('Accept','application/json')
        .set("Authorization",`Bearer ${token}`)
        .expect(200);
        expect(resposta.status).toBe(200);
        //console.log(resposta.body);
    });
    test("Deve criar um abastecimento com sucesso", async () => {
    const novoAbastecimento = {    
        veiculo: "68e961273823059a4013249e",                        //copiar igual
        data_abastecimento: "2043-07-17T17:30:36.657Z",     //copiar igual
        reserva: "68e961333823059a40134324"                      //copiar igual
    }

        const resposta = await req 
        .post(`/abastecimentos`)
        .send(novoAbastecimento)
        .set("Authorization",`Bearer ${token}`);
        //console.log(resposta.body);
        expect(201);
        expect(resposta.status).toBe(201);
        expect(resposta.body.data.veiculo).toBe(novoAbastecimento.veiculo);
        expect(resposta.body.data.data_abastecimento).toBe(novoAbastecimento.data_abastecimento);
        expect(resposta.body.data.reserva).toBe(novoAbastecimento.reserva);
        abastecimentoVeiculo = resposta.body.data.veiculo;
        abastecimentoData =resposta.body.data.data_abastecimento;
        abastecimentoReserva=resposta.body.data.reserva;
    });


    it("Deve atualizar um abastecimento por ID", async () => {
        const abastecimentoPatch = {
            veiculo: "68e961273823059a4013249e",                        //copiar igual
            data_abastecimento: "2043-07-17T17:30:36.657Z",     //copiar igual
            reserva: "68e961333823059a40134324"                      //copiar igual
        };

        const dados = await req
            .patch(`/abastecimentos/${abastecimentoId}`)
            .send(abastecimentoPatch)
            .set("Accept", "application/json")
            .set("Authorization", `Bearer ${token}`)
            .expect("content-type", /json/)
            .expect(200);

        expect(dados.status).toBe(200);
        expect(dados.body?.data?.veiculo).toEqual(abastecimentoPatch.veiculo);
        expect(dados.body?.data?.data_abastecimento).toEqual(abastecimentoPatch.data_abastecimento);
        expect(dados.body?.data?.reserva).toEqual(abastecimentoPatch.reserva);
    });
      //delete
      it("Deve excluir um abastecimento por ID", async () => {

        const dados = await req
        .delete(`/abastecimentos/${abastecimentoId}`)
        .set("Accept", "application/json")
        .set("Authorization", `Bearer ${token}`)
        .expect("content-type", /json/)
         .expect(200);
         expect(dados.status).toBe(200);
        });
    
  
});