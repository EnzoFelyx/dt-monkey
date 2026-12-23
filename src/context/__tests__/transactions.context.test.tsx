import { createDeferred, createFakeApi, FakeApi, FakeApiFailure } from "@/shared/testing/fakeApi"
import { createPage, createTransactionFixture } from "@/shared/testing/fixtures"
import { act, renderHook } from "@testing-library/react-native"
import { TransactionContextProvide, useTransactionContext } from "../transactions.context"

const LIST = "GET /transaction"

const bakery = createTransactionFixture({ id: 1, description: "Padaria" })
const salary = createTransactionFixture({ id: 2, description: "Salário" })

let api: FakeApi

beforeEach(() => {
    api = createFakeApi()
})

const renderContext = async () => {
    const { result } = await renderHook(useTransactionContext, { wrapper: TransactionContextProvide })
    return result
}

const lastListParams = () => {
    const url = api.requestsTo(LIST).at(-1)?.url
    return Object.fromEntries(url?.searchParams ?? [])
}

describe("paginação", () => {
    it("acrescenta a página seguinte no fim da lista", async () => {
        api.on(LIST, ({ url }) => url.searchParams.get("page") === "1"
            ? createPage([bakery], { totalRows: 16, totalPages: 2 })
            : createPage([salary], { totalRows: 16, totalPages: 2 }))
        const context = await renderContext()

        await act(() => context.current.fetchTransactions())
        await act(() => context.current.loadMoreTransactions())

        expect(context.current.transactions).toEqual([bakery, salary])
        expect(context.current.pagination).toMatchObject({ page: 2, totalPages: 2, totalRows: 16 })
    })

    it("não pede outra página quando já está na última", async () => {
        api.on(LIST, () => createPage([bakery]))
        const context = await renderContext()

        await act(() => context.current.fetchTransactions())
        await act(() => context.current.loadMoreTransactions())

        expect(api.requestsTo(LIST)).toHaveLength(1)
    })

    it("atualiza de uma vez todas as páginas já abertas e continua da mesma página", async () => {
        api.on(LIST, () => createPage([bakery], { totalRows: 40, totalPages: 3 }))
        const context = await renderContext()
        await act(() => context.current.fetchTransactions())
        await act(() => context.current.loadMoreTransactions())

        api.on(LIST, () => createPage([bakery, salary], { totalRows: 40, totalPages: 2 }))
        await act(() => context.current.refreshTransaction())

        expect(lastListParams()).toMatchObject({ page: "1", perPage: "30" })
        expect(context.current.transactions).toEqual([bakery, salary])
        expect(context.current.pagination).toMatchObject({ page: 2, totalPages: 3 })
    })
})

describe("busca", () => {
    it("envia o texto buscado e o mantém ao atualizar", async () => {
        api.on(LIST, () => createPage([bakery]))
        const context = await renderContext()

        await act(() => context.current.setSearchText("pad"))
        await act(() => context.current.fetchTransactions())
        expect(lastListParams()).toMatchObject({ searchText: "pad" })

        await act(() => context.current.refreshTransaction())
        expect(lastListParams()).toMatchObject({ searchText: "pad" })
    })

    it("ignora a resposta antiga que chega depois da mais nova", async () => {
        const older = createDeferred<unknown>()
        const newer = createDeferred<unknown>()
        api.on(LIST, ({ url }) => url.searchParams.get("searchText") ? older.promise : newer.promise)
        const context = await renderContext()

        await act(() => context.current.setSearchText("pad"))
        let olderSearch: Promise<void> | undefined
        await act(() => { olderSearch = context.current.fetchTransactions() })
        await act(() => context.current.setSearchText(""))
        let newerSearch: Promise<void> | undefined
        await act(() => { newerSearch = context.current.fetchTransactions() })

        await act(async () => {
            newer.resolve(createPage([bakery, salary]))
            await newerSearch
        })
        await act(async () => {
            older.resolve(createPage([bakery]))
            await olderSearch
        })

        expect(context.current.transactions).toEqual([bakery, salary])
        expect(context.current.pagination.totalRows).toBe(2)
    })

    it("não avisa sobre o erro de uma busca que já foi trocada por outra", async () => {
        const older = createDeferred<unknown>()
        api.on(LIST, () => older.promise)
        const context = await renderContext()
        let olderSearch: Promise<void> | undefined
        await act(() => { olderSearch = context.current.fetchTransactions() })

        api.on(LIST, () => createPage([salary]))
        await act(() => context.current.fetchTransactions())
        older.reject(new FakeApiFailure(500, "Erro interno"))

        await act(() => expect(olderSearch).resolves.toBeUndefined())
        expect(context.current.transactions).toEqual([salary])
    })

    it("não junta a página seguinte da lista antiga com o resultado da busca nova", async () => {
        api.on(LIST, () => createPage([bakery], { totalRows: 30, totalPages: 2 }))
        const context = await renderContext()
        await act(() => context.current.fetchTransactions())

        const nextPage = createDeferred<unknown>()
        api.on(LIST, () => nextPage.promise)
        let loadingMore: Promise<void> | undefined
        await act(() => { loadingMore = context.current.loadMoreTransactions() })

        api.on(LIST, () => createPage([salary]))
        await act(() => context.current.setSearchText("sal"))
        await act(() => context.current.fetchTransactions())
        await act(async () => {
            nextPage.resolve(createPage([bakery], { totalRows: 30, totalPages: 2 }))
            await loadingMore
        })

        expect(context.current.transactions).toEqual([salary])
    })

    it("espera a busca terminar antes de carregar mais páginas", async () => {
        api.on(LIST, () => createPage([bakery], { totalRows: 30, totalPages: 2 }))
        const context = await renderContext()
        await act(() => context.current.fetchTransactions())

        const search = createDeferred<unknown>()
        api.on(LIST, () => search.promise)
        let searching: Promise<void> | undefined
        await act(() => { searching = context.current.fetchTransactions() })
        await act(() => context.current.loadMoreTransactions())
        expect(api.requestsTo(LIST)).toHaveLength(2)

        await act(async () => {
            search.resolve(createPage([salary]))
            await searching
        })
        expect(context.current.transactions).toEqual([salary])
    })
})

describe("filtros", () => {
    const filters = {
        typeId: 1,
        from: new Date("2026-03-01T03:00:00.000Z"),
        to: new Date("2026-04-01T02:59:59.999Z"),
        categoryIds: { 1: true, 2: false, 3: true }
    }

    it("aplica os filtros e envia só as categorias marcadas", async () => {
        api.on(LIST, () => createPage([salary]))
        const context = await renderContext()

        await act(() => context.current.applyFilters(filters))

        const { searchParams } = api.requestsTo(LIST)[0].url
        expect(searchParams.getAll("categoryIds")).toEqual(["1", "3"])
        expect(lastListParams()).toMatchObject({
            page: "1",
            typeId: "1",
            from: filters.from.toISOString(),
            to: filters.to.toISOString()
        })
        expect(context.current.transactions).toEqual([salary])
    })

    it("mantém os filtros aplicados ao atualizar a lista e ao carregar mais", async () => {
        api.on(LIST, () => createPage([salary], { totalRows: 30, totalPages: 2 }))
        const context = await renderContext()
        await act(() => context.current.applyFilters(filters))

        await act(() => context.current.refreshTransaction())
        expect(lastListParams()).toMatchObject({ typeId: "1" })

        await act(() => context.current.loadMoreTransactions())
        expect(lastListParams()).toMatchObject({ page: "2", typeId: "1" })
    })

    it("limpa os filtros e a busca", async () => {
        api.on(LIST, () => createPage([bakery, salary]))
        const context = await renderContext()
        await act(() => context.current.setSearchText("sal"))
        await act(() => context.current.applyFilters(filters))

        await act(() => context.current.resetFilter())

        expect(lastListParams()).toEqual({ page: "1", perPage: "15", searchText: "" })
        expect(context.current.searchText).toBe("")
        expect(context.current.filters).toEqual({ categoryIds: {} })
    })
})

describe("criar, editar e excluir", () => {
    it.each([
        ["criar", "POST /transaction", "createNewTransaction"],
        ["editar", "PUT /transaction", "updateTransaction"]
    ] as const)("recarrega a lista depois de %s", async (_, route, action) => {
        api.on(route, () => undefined)
        api.on(LIST, () => createPage([salary], { totalTransactions: { revenue: 3000, expense: 0, total: 3000 } }))
        const context = await renderContext()

        await act(() => context.current[action]({ id: 2, description: "Salário", value: 3000, typeId: 1, categoryId: 1 }))

        expect(api.requestsTo(route)).toHaveLength(1)
        expect(context.current.transactions).toEqual([salary])
        expect(context.current.totalTransactions.total).toBe(3000)
    })

    it("tira da lista a transação excluída", async () => {
        api.on(LIST, () => createPage([bakery, salary]))
        api.on("DELETE /transaction/1", () => undefined)
        const context = await renderContext()
        await act(() => context.current.fetchTransactions())

        api.on(LIST, () => createPage([salary]))
        await act(() => context.current.deleteTransaction(1))

        expect(context.current.transactions).toEqual([salary])
    })

    it("mantém a lista quando a exclusão falha", async () => {
        api.on(LIST, () => createPage([bakery]))
        api.on("DELETE /transaction/1", () => { throw new FakeApiFailure(500, "Erro interno") })
        const context = await renderContext()
        await act(() => context.current.fetchTransactions())

        await act(() => expect(context.current.deleteTransaction(1)).rejects.toHaveProperty("message", "Erro interno"))

        expect(context.current.transactions).toEqual([bakery])
        expect(api.requestsTo(LIST)).toHaveLength(1)
    })
})
