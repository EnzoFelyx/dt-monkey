import { createTransaction } from "@/shared/interfaces/https/create-transaction"
import { TransactionCategory } from "@/shared/interfaces/https/transaction-category-response"
import * as transactionService from "@/shared/services/dt-money/transaction.service"
import { createContext, FC, PropsWithChildren, useContext, useState } from "react"

export type TransactionContextType = {
    fetchCategories: () => Promise<void>
    categories: TransactionCategory[]
    createNewTransaction: (transaction: createTransaction) => Promise<void>
}

export const TransactionContext = createContext({} as TransactionContextType)

export const TransactionContextProvide: FC<PropsWithChildren> = ({ children }) => {

    const [categories, setCategories] = useState<TransactionCategory[]>([])

    const fetchCategories = async () => {
        const categoriesResponse = await transactionService.getTransactionCategories()
        setCategories(categoriesResponse)
    }

    const createNewTransaction = async (transaction: createTransaction) => {
        await transactionService.createNewTransaction(transaction)
    }

    return (
        <TransactionContext.Provider value={{ fetchCategories, categories, createNewTransaction }}>
            {children}
        </TransactionContext.Provider>
    )
}

export const useTransactionContext = () => {
    return useContext(TransactionContext)
}