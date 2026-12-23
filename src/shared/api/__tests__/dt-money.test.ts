import { AppError } from "@/shared/helpers/AppError"
import { createFakeApi, FakeApi, FakeApiFailure } from "@/shared/testing/fakeApi"
import { session } from "@/shared/testing/fixtures"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { dtMoneyAPI } from "../dt-money"

let api: FakeApi

beforeEach(async () => {
    await AsyncStorage.clear()
    api = createFakeApi()
})

it("envia o token da sessão salva", async () => {
    await AsyncStorage.setItem("dt-money-user", JSON.stringify(session))
    api.on("GET /transaction", () => [])

    await dtMoneyAPI.get("/transaction")

    expect(api.requestsTo("GET /transaction")[0].authorization).toBe("Bearer token-de-teste")
})

it("não envia autorização sem sessão", async () => {
    api.on("GET /transaction", () => [])

    await dtMoneyAPI.get("/transaction")

    expect(api.requestsTo("GET /transaction")[0].authorization).toBeUndefined()
})

it("transforma o erro da API em AppError com a mensagem dela", async () => {
    api.on("GET /transaction", () => { throw new FakeApiFailure(401, "Token inválido") })

    const error = await dtMoneyAPI.get("/transaction").catch((reason: unknown) => reason)

    expect(error).toBeInstanceOf(AppError)
    expect(error).toHaveProperty("message", "Token inválido")
})

it("avisa que a requisição falhou quando a API não responde", async () => {
    api.on("GET /transaction", () => { throw new FakeApiFailure() })

    const error = await dtMoneyAPI.get("/transaction").catch((reason: unknown) => reason)

    expect(error).toBeInstanceOf(AppError)
    expect(error).toHaveProperty("message", "Falha na requisição")
})
