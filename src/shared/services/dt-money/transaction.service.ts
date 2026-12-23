import { dtMoneyAPI } from "@/shared/api/dt-money";
import { createTransaction } from "@/shared/interfaces/https/create-transaction";
import { GetTransactionParams, GetTransactionResponse } from "@/shared/interfaces/https/get-transaction-resquet";
import { TransactionCategory } from "@/shared/interfaces/https/transaction-category-response";
import { updateTransaction } from "@/shared/interfaces/https/update-transaction";
import qs from "qs";

export const getTransactionCategories = async (): Promise<TransactionCategory[]> => {
    const { data } = await dtMoneyAPI.get<TransactionCategory[]>("/transaction/categories")
    return data
}

export const createNewTransaction = async (transaction: createTransaction) => {
    await dtMoneyAPI.post("/transaction", transaction)
}

const OLDEST_DATE = new Date(0)

export const getTransactions = async ({ from, ...params }: GetTransactionParams): Promise<GetTransactionResponse> => {
    const { data } = await dtMoneyAPI.get<GetTransactionResponse>("/transaction", {
        // A API não devolve nada quando recebe só a data final, então a inicial vai junto
        params: { ...params, from: from ?? (params.to && OLDEST_DATE) },
        paramsSerializer: (params) => qs.stringify(params, { arrayFormat: "repeat" })
    })
    return data
}

export const deleteTransaction = async (id: number) => {
    await dtMoneyAPI.delete(`transaction/${id}`)
}

export const updateTranasction = async (transaction: updateTransaction) => {
    await dtMoneyAPI.put("/transaction", transaction)
}