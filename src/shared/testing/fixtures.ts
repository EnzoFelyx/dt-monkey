import { TransactionTypes } from "@/shared/enums/transaction-types"
import { IAuthenticateResponse } from "@/shared/interfaces/https/authenticate-response"
import { GetTransactionResponse } from "@/shared/interfaces/https/get-transaction-resquet"
import { TransactionCategory } from "@/shared/interfaces/https/transaction-category-response"
import { Transaction } from "@/shared/interfaces/transaction-request"

export const categories: TransactionCategory[] = [
    { id: 1, name: "Alimentação" },
    { id: 2, name: "Transporte" }
]

export const session: IAuthenticateResponse = {
    token: "token-de-teste",
    user: {
        id: 1,
        name: "Ana Teste",
        email: "ana@teste.dev",
        createdAt: new Date("2026-01-10T15:00:00.000Z"),
        updatedAt: null,
        deletedAt: null
    }
}

/** Meio-dia no horário local: o dia mostrado na tela não muda com o fuso de quem roda o teste */
export const localNoon = (year: number, month: number, day: number) => new Date(year, month - 1, day, 12).toISOString()

export const createTransactionFixture = (overrides: Partial<Transaction> = {}): Transaction => ({
    id: 1,
    description: "Padaria",
    value: 25.5,
    categoryId: 1,
    category: categories[0],
    typeId: TransactionTypes.EXPENSE,
    type: { id: TransactionTypes.EXPENSE, name: "Saída" },
    createdAt: localNoon(2026, 3, 5),
    updatedAt: localNoon(2026, 3, 5),
    deletedAt: "",
    ...overrides
})

export const createPage = (
    data: Transaction[],
    overrides: Partial<GetTransactionResponse> = {}
): GetTransactionResponse => ({
    data,
    page: 1,
    perPage: 15,
    totalRows: data.length,
    totalPages: 1,
    totalTransactions: { revenue: 0, expense: 0, total: 0 },
    ...overrides
})
