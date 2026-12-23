import { createFakeApi, FakeApi } from "@/shared/testing/fakeApi"
import { session } from "@/shared/testing/fixtures"
import * as authService from "../auth.service"

let api: FakeApi

beforeEach(() => {
    api = createFakeApi()
})

it("faz login com e-mail e senha e devolve a sessão", async () => {
    api.on("POST /auth/login", () => session)
    const credentials = { email: "ana@teste.dev", password: "senha-de-teste" }

    await expect(authService.authenticate(credentials)).resolves.toEqual(session)
    expect(api.requestsTo("POST /auth/login")[0].body).toEqual(credentials)
})

it("cadastra o usuário e devolve a sessão", async () => {
    api.on("POST /auth/register", () => session)
    const user = {
        name: "Ana Teste",
        email: "ana@teste.dev",
        password: "senha-de-teste",
        confirmPassword: "senha-de-teste"
    }

    await expect(authService.registerUser(user)).resolves.toEqual(session)
    expect(api.requestsTo("POST /auth/register")[0].body).toEqual(user)
})
