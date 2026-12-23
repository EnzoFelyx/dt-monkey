import { createFakeApi, FakeApi } from "@/shared/testing/fakeApi"
import { categories, createPage, createTransactionFixture } from "@/shared/testing/fixtures"
import * as transactionService from "../transaction.service"

let api: FakeApi

beforeEach(() => {
    api = createFakeApi()
})

describe("getTransactions", () => {
    it("devolve a página que veio da API", async () => {
        const page = createPage([createTransactionFixture()])
        api.on("GET /transaction", () => page)

        await expect(transactionService.getTransactions({ page: 1, perPage: 15 })).resolves.toEqual(page)
    })

    it("envia paginação, busca, tipo e datas na URL", async () => {
        api.on("GET /transaction", () => createPage([]))
        const from = new Date("2026-03-01T03:00:00.000Z")
        const to = new Date("2026-04-01T02:59:59.999Z")

        await transactionService.getTransactions({ page: 2, perPage: 15, searchText: "Pão & café", typeId: 1, from, to })

        const [{ url }] = api.requestsTo("GET /transaction")
        expect(Object.fromEntries(url.searchParams)).toEqual({
            page: "2",
            perPage: "15",
            searchText: "Pão & café",
            typeId: "1",
            from: from.toISOString(),
            to: to.toISOString()
        })
    })

    it("envia uma data inicial antiga quando o filtro só tem a final", async () => {
        api.on("GET /transaction", () => createPage([]))
        const to = new Date("2026-04-01T02:59:59.999Z")

        await transactionService.getTransactions({ page: 1, perPage: 15, to })

        const [{ url }] = api.requestsTo("GET /transaction")
        expect(url.searchParams.get("from")).toBe("1970-01-01T00:00:00.000Z")
        expect(url.searchParams.get("to")).toBe(to.toISOString())
    })

    it("repete o parâmetro para cada categoria, como a API espera", async () => {
        api.on("GET /transaction", () => createPage([]))

        await transactionService.getTransactions({ page: 1, perPage: 15, categoryIds: [1, 2] })

        const [{ url }] = api.requestsTo("GET /transaction")
        expect(url.searchParams.getAll("categoryIds")).toEqual(["1", "2"])
    })

    it("não envia os filtros que estão vazios", async () => {
        api.on("GET /transaction", () => createPage([]))

        await transactionService.getTransactions({ page: 1, perPage: 15, typeId: undefined, from: undefined, categoryIds: [] })

        const [{ url }] = api.requestsTo("GET /transaction")
        expect([...url.searchParams.keys()]).toEqual(["page", "perPage"])
    })
})

it("busca as categorias", async () => {
    api.on("GET /transaction/categories", () => categories)

    await expect(transactionService.getTransactionCategories()).resolves.toEqual(categories)
})

it("envia os dados da transação criada", async () => {
    api.on("POST /transaction", () => undefined)
    const transaction = { description: "Salário", value: 3000, typeId: 1, categoryId: 2 }

    await transactionService.createNewTransaction(transaction)

    expect(api.requestsTo("POST /transaction")).toEqual([expect.objectContaining({ body: transaction })])
})

it("envia os dados da transação editada, com o id", async () => {
    api.on("PUT /transaction", () => undefined)
    const transaction = { id: 7, description: "Mercado", value: 80, typeId: 2, categoryId: 1 }

    await transactionService.updateTranasction(transaction)

    expect(api.requestsTo("PUT /transaction")).toEqual([expect.objectContaining({ body: transaction })])
})

it("exclui pelo id", async () => {
    api.on("DELETE /transaction/7", () => undefined)

    await transactionService.deleteTransaction(7)

    expect(api.requestsTo("DELETE /transaction/7")).toHaveLength(1)
})
