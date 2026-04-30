import { dtMoneyAPI } from "@/shared/api/dt-money";
import { createTransaction } from "@/shared/interfaces/https/create-transaction";
import { TransactionCategory } from "@/shared/interfaces/https/transaction-category-response";

export const getTransactionCategories = async (): Promise<TransactionCategory[]> => {
    const { data } = await dtMoneyAPI.get<TransactionCategory[]>("/transaction/categories")
    return data
}

export const createNewTransaction = async (transaction: createTransaction) => {
    await dtMoneyAPI.post("/transaction", transaction)
}