import { TransactionTypes } from "@/shared/enums/transaction-types"
import { createDeferred, createFakeApi, FakeApi, FakeApiFailure } from "@/shared/testing/fakeApi"
import { categories, createPage, createTransactionFixture, localNoon, session } from "@/shared/testing/fixtures"
import { renderApp } from "@/shared/testing/renderApp"
import { act, screen, userEvent } from "@testing-library/react-native"

jest.useFakeTimers()

const LIST = "GET /transaction"

const bakery = createTransactionFixture({ id: 1, description: "Padaria" })
const salary = createTransactionFixture({
    id: 2,
    description: "Salário",
    typeId: TransactionTypes.REVENUE,
    type: { id: TransactionTypes.REVENUE, name: "Entrada" },
    createdAt: localNoon(2026, 3, 10)
})

let api: FakeApi

beforeEach(() => {
    api = createFakeApi()
    api.on("GET /transaction/categories", () => categories)
    api.on(LIST, () => createPage([bakery, salary]))
})

const lastListParams = () => {
    const url = api.requestsTo(LIST).at(-1)?.url
    return Object.fromEntries(url?.searchParams ?? [])
}

const search = async (text: string) => {
    await userEvent.type(screen.getByPlaceholderText("Busque uma transação"), text)
    await act(() => jest.advanceTimersByTimeAsync(500))
}

describe("lista", () => {
    it("mostra as transações e o total de itens", async () => {
        await renderApp(session)

        expect(await screen.findByText("Padaria")).toBeOnTheScreen()
        expect(screen.getByText("Salário")).toBeOnTheScreen()
        expect(screen.getByText("2 Itens")).toBeOnTheScreen()
    })

    it("busca a lista uma vez só ao abrir", async () => {
        await renderApp(session)
        await screen.findByText("Padaria")
        await act(() => jest.advanceTimersByTimeAsync(1000))

        expect(api.requestsTo(LIST)).toHaveLength(1)
    })

    it("mostra nos cartões a data da última entrada e da última saída", async () => {
        await renderApp(session)
        await screen.findByText("Padaria")

        expect(screen.getByText("Última saída em 5 de março")).toBeOnTheScreen()
        expect(screen.getByText("Última entrada em 10 de março")).toBeOnTheScreen()
    })

    it("só diz que não há transações depois que a API responde", async () => {
        const list = createDeferred<unknown>()
        api.on(LIST, () => list.promise)
        await renderApp(session)
        await screen.findByText("Nova transação")
        await act(() => jest.advanceTimersByTimeAsync(0))

        expect(screen.queryByText("Nenhuma transação encontrada")).not.toBeOnTheScreen()
        expect(screen.queryByText("Nenhuma transação registrada")).not.toBeOnTheScreen()

        await act(async () => list.resolve(createPage([])))
        expect(await screen.findByText("Nenhuma transação encontrada")).toBeOnTheScreen()
    })

    it("avisa quando não consegue carregar", async () => {
        api.on(LIST, () => { throw new FakeApiFailure() })
        await renderApp(session)

        expect(await screen.findByText("Falha na requisição")).toBeOnTheScreen()
    })
})

describe("busca", () => {
    it("filtra pelo texto digitado", async () => {
        await renderApp(session)
        await screen.findByText("Salário")
        api.on(LIST, () => createPage([bakery]))

        await search("pad")

        expect(lastListParams()).toMatchObject({ searchText: "pad" })
        expect(screen.queryByText("Salário")).not.toBeOnTheScreen()
    })

    it("avisa quando a busca falha", async () => {
        await renderApp(session)
        await screen.findByText("Salário")
        api.on(LIST, () => { throw new FakeApiFailure(500, "Erro interno") })

        await search("pad")

        expect(await screen.findByText("Erro interno")).toBeOnTheScreen()
    })
})

describe("filtros", () => {
    const openFilters = async () => {
        await userEvent.press(screen.getByLabelText("Filtrar"))
        await screen.findByText("Filtrar transações")
    }

    // "Entrada" e "Saída" também são os títulos dos cartões de resumo, que vêm antes no painel
    const pressType = async (name: string) => {
        await userEvent.press(screen.getAllByText(name).at(-1)!)
    }

    beforeEach(async () => {
        await renderApp(session)
        await screen.findByText("Salário")
        await openFilters()
    })

    it("aplica o tipo e a categoria escolhidos", async () => {
        await pressType("Entrada")
        await userEvent.press(screen.getAllByText("Transporte").at(-1)!)
        await userEvent.press(screen.getByText("Filtrar"))

        expect(lastListParams()).toMatchObject({ typeId: "1", categoryIds: "2" })
        expect(screen.queryByText("Filtrar transações")).not.toBeOnTheScreen()
    })

    it("não aplica o filtro quando o painel é fechado no X", async () => {
        await pressType("Entrada")
        await userEvent.press(screen.getByLabelText("Fechar"))

        await search("sal")

        expect(lastListParams()).toMatchObject({ searchText: "sal" })
        expect(lastListParams()).not.toHaveProperty("typeId")
    })

    it("diz ao leitor de tela quais filtros estão marcados", async () => {
        const revenue = screen.getByRole("checkbox", { name: "Entrada" })
        expect(revenue).not.toBeChecked()

        await userEvent.press(revenue)

        expect(revenue).toBeChecked()
        expect(screen.getByRole("button", { name: "Limpar Filtros" })).toBeOnTheScreen()
    })

    it("desmarca o tipo no segundo toque", async () => {
        await pressType("Entrada")
        await pressType("Entrada")
        await userEvent.press(screen.getByText("Filtrar"))

        expect(lastListParams()).not.toHaveProperty("typeId")
    })
})

describe("nova transação", () => {
    const fillForm = async () => {
        await userEvent.type(screen.getByPlaceholderText("Descrição"), "Mercado")
        await userEvent.type(screen.getByPlaceholderText("Valor"), "8000")
        await userEvent.press(screen.getByText("Categoria"))
        await userEvent.press(screen.getAllByText("Alimentação").at(-1)!)
        await userEvent.press(screen.getAllByText("Saída").at(-1)!)
    }

    beforeEach(async () => {
        await renderApp(session)
        await screen.findByText("Salário")
        await userEvent.press(screen.getByText("Nova transação"))
        await screen.findByText("Registrar")
    })

    it("tira o erro do campo assim que ele é preenchido", async () => {
        await userEvent.press(screen.getByText("Registrar"))
        expect(await screen.findByText("A descrição é obrigatória")).toBeOnTheScreen()
        expect(screen.getByText("O valor deve ser maior que zero")).toBeOnTheScreen()

        await userEvent.type(screen.getByPlaceholderText("Descrição"), "Mercado")

        expect(screen.queryByText("A descrição é obrigatória")).not.toBeOnTheScreen()
        expect(screen.getByText("O valor deve ser maior que zero")).toBeOnTheScreen()
    })

    it("cria a transação e atualiza a lista", async () => {
        const market = createTransactionFixture({ id: 3, description: "Mercado" })
        api.on("POST /transaction", () => undefined)

        await fillForm()
        api.on(LIST, () => createPage([market, bakery, salary]))
        await userEvent.press(screen.getByText("Registrar"))

        expect(await screen.findByText("Mercado")).toBeOnTheScreen()
        expect(screen.getByText("Transação criada com sucesso")).toBeOnTheScreen()
        expect(api.requestsTo("POST /transaction")[0].body).toEqual(
            { description: "Mercado", value: 80, categoryId: 1, typeId: TransactionTypes.EXPENSE }
        )
    })

    it("fecha o painel quando salvou mas a lista não atualizou, para não salvar de novo", async () => {
        api.on("POST /transaction", () => undefined)
        await fillForm()
        api.on(LIST, () => { throw new FakeApiFailure() })

        await userEvent.press(screen.getByText("Registrar"))

        expect(await screen.findByText("Transação salva, mas a lista não atualizou")).toBeOnTheScreen()
        expect(screen.queryByText("Registrar")).not.toBeOnTheScreen()
    })

    it("mantém o painel aberto quando não salvou", async () => {
        api.on("POST /transaction", () => { throw new FakeApiFailure(500, "Erro interno") })
        await fillForm()

        await userEvent.press(screen.getByText("Registrar"))

        expect(await screen.findByText("Erro interno")).toBeOnTheScreen()
        expect(screen.getByText("Registrar")).toBeOnTheScreen()
    })
})
