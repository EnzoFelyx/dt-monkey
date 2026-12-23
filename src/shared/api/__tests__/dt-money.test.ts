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

describe("endereço da API", () => {
    const loadBaseURL = (apiURL?: string) => {
        const previous = process.env.EXPO_PUBLIC_API_URL
        if (apiURL) process.env.EXPO_PUBLIC_API_URL = apiURL
        else delete process.env.EXPO_PUBLIC_API_URL

        let baseURL: string | undefined
        jest.isolateModules(() => {
            const module: typeof import("../dt-money") = require("../dt-money")
            baseURL = module.dtMoneyAPI.defaults.baseURL
        })

        if (previous === undefined) delete process.env.EXPO_PUBLIC_API_URL
        else process.env.EXPO_PUBLIC_API_URL = previous
        return baseURL
    }

    it("usa o da variável de ambiente", () => {
        expect(loadBaseURL("http://192.168.0.10:3001")).toBe("http://192.168.0.10:3001")
    })

    it("sem a variável, usa a própria máquina", () => {
        expect(loadBaseURL()).toBe("http://localhost:3001")
    })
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
