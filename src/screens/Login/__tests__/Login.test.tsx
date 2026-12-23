import { createFakeApi, FakeApi, FakeApiFailure } from "@/shared/testing/fakeApi"
import { categories, createPage, session } from "@/shared/testing/fixtures"
import { renderApp } from "@/shared/testing/renderApp"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { screen, userEvent } from "@testing-library/react-native"

jest.useFakeTimers()

let api: FakeApi

beforeEach(async () => {
    api = createFakeApi()
    api.on("GET /transaction/categories", () => categories)
    api.on("GET /transaction", () => createPage([]))
    await renderApp()
})

const submit = async (email: string, password: string) => {
    const user = userEvent.setup()
    await user.type(await screen.findByLabelText("Email"), email)
    await user.type(screen.getByLabelText("Senha"), password)
    await user.press(screen.getByText("Login"))
}

it("mostra os erros de validação e não chama a API", async () => {
    await submit("ana@", "123")

    expect(await screen.findByText("Email inválido")).toBeOnTheScreen()
    expect(screen.getByText("A senha deve ter no mínimo 6 caracteres")).toBeOnTheScreen()
    expect(api.requestsTo("POST /auth/login")).toHaveLength(0)
})

it("mostra a mensagem da API quando a senha está errada", async () => {
    api.on("POST /auth/login", () => { throw new FakeApiFailure(401, "Credenciais inválidas") })

    await submit("ana@teste.dev", "senha-errada")

    expect(await screen.findByText("Credenciais inválidas")).toBeOnTheScreen()
    expect(screen.getByLabelText("Email")).toBeOnTheScreen()
})

it("entra na Home, guarda a sessão e volta ao login ao sair", async () => {
    api.on("POST /auth/login", () => session)

    await submit("ana@teste.dev", "senha-de-teste")

    expect(await screen.findByText("Nova transação")).toBeOnTheScreen()
    await expect(AsyncStorage.getItem("dt-money-user")).resolves.toContain(session.token)

    await userEvent.press(screen.getByText("Sair da conta"))

    expect(await screen.findByLabelText("Email")).toBeOnTheScreen()
    await expect(AsyncStorage.getItem("dt-money-user")).resolves.toBeNull()
})
