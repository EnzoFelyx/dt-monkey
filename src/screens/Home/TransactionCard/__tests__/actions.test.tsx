import { Snackbar } from "@/components/Snackbar"
import { BottomSheetProvider } from "@/context/bottomsheet.context"
import { SnackbarContextProvider } from "@/context/snackbar.context"
import { TransactionContextProvide } from "@/context/transactions.context"
import { createFakeApi, FakeApi, FakeApiFailure } from "@/shared/testing/fakeApi"
import { createPage, createTransactionFixture } from "@/shared/testing/fixtures"
import { render, screen, userEvent } from "@testing-library/react-native"
import { ReactElement } from "react"
import { EditTransaction } from "../LeftAction/EditTransaction"
import { LeftAction } from "../LeftAction"
import { RightAction } from "../RightAction"

jest.useFakeTimers()

const bakery = createTransactionFixture({ id: 1, description: "Padaria" })

let api: FakeApi

beforeEach(() => {
    api = createFakeApi()
    api.on("GET /transaction", () => createPage([bakery]))
})

// As ações só ficam tocáveis depois do gesto nativo de arrastar, que o Jest não faz.
// Por isso são renderizadas direto, fora do card.
const renderAction = (action: ReactElement) => render(
    <SnackbarContextProvider>
        <TransactionContextProvide>
            <BottomSheetProvider>{action}</BottomSheetProvider>
        </TransactionContextProvide>
        <Snackbar />
    </SnackbarContextProvider>
)

describe("excluir", () => {
    beforeEach(async () => {
        await renderAction(<RightAction transactionID={bakery.id} />)
        await userEvent.press(screen.getByLabelText("Apagar"))
    })

    it("exclui só depois da confirmação", async () => {
        api.on("DELETE /transaction/1", () => undefined)
        expect(api.requestsTo("DELETE /transaction/1")).toHaveLength(0)

        await userEvent.press(screen.getByText("Apagar"))

        expect(await screen.findByText("Transação deletada com sucesso")).toBeOnTheScreen()
        expect(api.requestsTo("DELETE /transaction/1")).toHaveLength(1)
    })

    it("não exclui ao cancelar", async () => {
        await userEvent.press(screen.getByText("Cancelar"))

        expect(screen.queryByText("Apagar transação?")).not.toBeOnTheScreen()
        expect(api.requestsTo("DELETE /transaction/1")).toHaveLength(0)
    })

    it("fecha a confirmação quando apagou mas a lista não atualizou", async () => {
        api.on("DELETE /transaction/1", () => undefined)
        api.on("GET /transaction", () => { throw new FakeApiFailure() })

        await userEvent.press(screen.getByText("Apagar"))

        expect(await screen.findByText("Transação apagada, mas a lista não atualizou")).toBeOnTheScreen()
        expect(screen.queryByText("Apagar transação?")).not.toBeOnTheScreen()
    })

    it("mostra o erro da API e mantém a confirmação aberta", async () => {
        api.on("DELETE /transaction/1", () => { throw new FakeApiFailure(500, "Erro interno") })

        await userEvent.press(screen.getByText("Apagar"))

        expect(await screen.findByText("Erro interno")).toBeOnTheScreen()
        expect(screen.getByText("Apagar transação?")).toBeOnTheScreen()
    })
})

it("recolhe o card ao abrir a edição", async () => {
    const closeActions = jest.fn()
    await renderAction(<LeftAction transaction={bakery} closeActions={closeActions} />)

    await userEvent.press(screen.getByLabelText("Editar"))

    expect(closeActions).toHaveBeenCalledTimes(1)
    expect(screen.getByText("Editar transação")).toBeOnTheScreen()
})

describe("editar", () => {
    beforeEach(async () => {
        await renderAction(<EditTransaction transaction={bakery} />)
    })

    it("salva a alteração, mantendo os outros dados", async () => {
        api.on("PUT /transaction", () => undefined)
        const description = screen.getByDisplayValue("Padaria")
        await userEvent.clear(description)
        await userEvent.type(description, "Padoca")

        await userEvent.press(screen.getByText("Atualizar"))

        expect(api.requestsTo("PUT /transaction")[0].body).toEqual(
            { id: 1, description: "Padoca", value: 25.5, categoryId: 1, typeId: 2 }
        )
        expect(await screen.findByText("Transação atualizada com sucesso")).toBeOnTheScreen()
    })

    it("tira o erro do campo assim que ele é preenchido", async () => {
        const description = screen.getByDisplayValue("Padaria")
        await userEvent.clear(description)
        await userEvent.press(screen.getByText("Atualizar"))
        expect(await screen.findByText("A descrição é obrigatória")).toBeOnTheScreen()

        await userEvent.type(description, "Padoca")

        expect(screen.queryByText("A descrição é obrigatória")).not.toBeOnTheScreen()
    })
})
