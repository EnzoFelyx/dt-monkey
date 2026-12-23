import { createFakeApi, FakeApi, FakeApiFailure } from "@/shared/testing/fakeApi"
import { categories, createPage, session } from "@/shared/testing/fixtures"
import { renderApp } from "@/shared/testing/renderApp"
import { screen, userEvent } from "@testing-library/react-native"

jest.useFakeTimers()

let api: FakeApi

beforeEach(async () => {
    api = createFakeApi()
    api.on("GET /transaction/categories", () => categories)
    api.on("GET /transaction", () => createPage([]))
    await renderApp()
    await userEvent.press(await screen.findByText("Cadastrar"))
    await screen.findByLabelText("Nome")
})

const submit = async ({ confirmPassword = "senha-de-teste" } = {}) => {
    const user = userEvent.setup()
    await user.type(screen.getByLabelText("Nome"), "Ana Teste")
    await user.type(screen.getByPlaceholderText("mail@example.com"), "ana@teste.dev")
    await user.type(screen.getByLabelText("Senha"), "senha-de-teste")
    await user.type(screen.getByLabelText("Confirmar senha"), confirmPassword)
    await user.press(screen.getByText("Cadastrar"))
}

it("avisa quando as senhas são diferentes e não chama a API", async () => {
    await submit({ confirmPassword: "outra-senha" })

    expect(await screen.findByText("As senhas devem ser iguais")).toBeOnTheScreen()
    expect(api.requestsTo("POST /auth/register")).toHaveLength(0)
})

it("mostra a mensagem da API quando o e-mail já existe", async () => {
    api.on("POST /auth/register", () => { throw new FakeApiFailure(409, "E-mail já cadastrado") })

    await submit()

    expect(await screen.findByText("E-mail já cadastrado")).toBeOnTheScreen()
})

it("cadastra e entra na Home", async () => {
    api.on("POST /auth/register", () => session)

    await submit()

    expect(await screen.findByText("Nova transação")).toBeOnTheScreen()
})
