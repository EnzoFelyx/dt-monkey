import { createTransaction } from "@/shared/interfaces/https/create-transaction"
import { TransactionCategory } from "@/shared/interfaces/https/transaction-category-response"
import { TotalTransaction } from "@/shared/interfaces/total-transaction"
import { Transaction } from "@/shared/interfaces/transaction-request"
import * as transactionService from "@/shared/services/dt-money/transaction.service"
import { createContext, FC, PropsWithChildren, useCallback, useContext, useState } from "react"

export type TransactionContextType = {
    fetchCategories: () => Promise<void>
    categories: TransactionCategory[]
    createNewTransaction: (transaction: createTransaction) => Promise<void>
    fetchTransactions: () => Promise<void>
    totalTransactions: TotalTransaction
    transactions: Transaction[]
}

export const TransactionContext = createContext({} as TransactionContextType)

export const TransactionContextProvide: FC<PropsWithChildren> = ({ children }) => {

    const [categories, setCategories] = useState<TransactionCategory[]>([])
    const [transactions, setTransactions] = useState<Transaction[]>([])

    const [totalTransactions, setTotalTransactions] = useState<TotalTransaction>({
        total: 0,
        revenue: 0,
        expense: 0
    })

    const fetchCategories = async () => {
        const categoriesResponse = await transactionService.getTransactionCategories()
        setCategories(categoriesResponse)
    }

    const createNewTransaction = async (transaction: createTransaction) => {
        await transactionService.createNewTransaction(transaction)
    }

    const fetchTransactions = useCallback(async () => {
        const transactionsResponse = await transactionService.getTransactions({
            page: 1,
            perPage: 10
        })
        setTransactions(transactionsResponse.data)
        setTotalTransactions(transactionsResponse.totalTransactions)
    }, [])

    return (
        <TransactionContext.Provider
            value={{
                fetchCategories,
                categories,
                createNewTransaction,
                fetchTransactions,
                totalTransactions,
                transactions
            }}
        >
            {children}
        </TransactionContext.Provider>
    )
}

export const useTransactionContext = () => {
    return useContext(TransactionContext)
}