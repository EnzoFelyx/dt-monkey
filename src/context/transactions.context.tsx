import { createTransaction } from "@/shared/interfaces/https/create-transaction"
import { Filters, Pagination } from "@/shared/interfaces/https/get-transaction-resquet"
import { TransactionCategory } from "@/shared/interfaces/https/transaction-category-response"
import { updateTransaction } from "@/shared/interfaces/https/update-transaction"
import { TotalTransaction } from "@/shared/interfaces/total-transaction"
import { Transaction } from "@/shared/interfaces/transaction-request"
import * as transactionService from "@/shared/services/dt-money/transaction.service"
import { createContext, FC, PropsWithChildren, useCallback, useContext, useMemo, useState } from "react"

const filterInitialValues = {
    categoryIds: {},
    typeId: undefined,
    from: undefined,
    to: undefined
}

interface FetchTransactionParams {
    page: number
}

interface Loadings {
    initial: boolean,
    refresh: boolean,
    loadMore: boolean,
}

interface HandleLoadingParams {
    key: keyof Loadings
    value: boolean
}

interface HandleFiltersParams {
    key: keyof Filters
    value: Date | Boolean | number
}

export type TransactionContextType = {
    fetchCategories: () => Promise<void>
    categories: TransactionCategory[]
    createNewTransaction: (transaction: createTransaction) => Promise<void>
    updateTransaction: (transaction: updateTransaction) => Promise<void>
    deleteTransaction: (transactionId: number) => Promise<void>
    fetchTransactions: (params: FetchTransactionParams) => Promise<void>
    totalTransactions: TotalTransaction
    transactions: Transaction[]
    refreshTransaction: () => Promise<void>
    loadings: Loadings
    handleLoadings: (params: HandleLoadingParams) => void
    loadMoreTransactions: () => Promise<void>
    pagination: Pagination
    setSearchText: (text: string) => void
    searchText: string
    filters: Filters
    handleFilters: (params: HandleFiltersParams) => void
    handleCategoryFilter: (categoryId: number) => void
    resetFilter: () => Promise<void>
}

export const TransactionContext = createContext({} as TransactionContextType)

export const TransactionContextProvide: FC<PropsWithChildren> = ({ children }) => {

    const [categories, setCategories] = useState<TransactionCategory[]>([])
    const [transactions, setTransactions] = useState<Transaction[]>([])

    const [searchText, setSearchText] = useState("")

    const [filters, setFilters] = useState<Filters>(filterInitialValues)

    const [loadings, setLoadings] = useState<Loadings>({
        initial: false,
        refresh: false,
        loadMore: false
    })

    const [totalTransactions, setTotalTransactions] = useState<TotalTransaction>({
        total: 0,
        revenue: 0,
        expense: 0
    })

    const [pagination, setPagination] = useState<Pagination>({
        page: 1,
        perPage: 15,
        totalRows: 0,
        totalPages: 0,
    })

    const categoryIds = useMemo(
        () => Object.entries(filters.categoryIds)
            .filter(([key, value]) => value)
            .map(([key]) => Number(key)),
        [filters.categoryIds])

    const handleLoadings = ({ key, value }: HandleLoadingParams) => setLoadings((prevValue) => ({ ...prevValue, [key]: value }))

    const refreshTransaction = useCallback(async () => {

        const { page, perPage } = pagination

        const transactionsResponse = await transactionService.getTransactions({
            page: 1,
            perPage: page * perPage,
            searchText,
            ...filters,
            categoryIds
        })
        setTransactions(transactionsResponse.data)
        setTotalTransactions(transactionsResponse.totalTransactions)
        setPagination({
            ...pagination,
            page,
            // A API calcula o total com o perPage ampliado acima, então é refeito com o da lista
            totalPages: Math.ceil(transactionsResponse.totalRows / perPage),
            totalRows: transactionsResponse.totalRows
        })
    }, [pagination, searchText, filters, categoryIds])

    const fetchCategories = async () => {
        const categoriesResponse = await transactionService.getTransactionCategories()
        setCategories(categoriesResponse)
    }

    const createNewTransaction = async (transaction: createTransaction) => {
        await transactionService.createNewTransaction(transaction)
        await refreshTransaction()
    }

    const updateTransaction = async (transaction: updateTransaction) => {
        await transactionService.updateTranasction(transaction)
        await refreshTransaction()
    }

    const deleteTransaction = async (transactionId: number) => {
        await transactionService.deleteTransaction(transactionId)
        await refreshTransaction()
    }

    const fetchTransactions = useCallback(
        async ({ page = 1 }: FetchTransactionParams) => {
            const transactionsResponse = await transactionService.getTransactions({
                page: page,
                perPage: pagination.perPage,
                searchText,
                ...filters,
                categoryIds
            })

            if (page === 1) {
                setTransactions(transactionsResponse.data)
            }
            else {
                setTransactions((prevState) => [...prevState, ...transactionsResponse.data])
            }
            setTotalTransactions(transactionsResponse.totalTransactions)
            setPagination({ ...pagination, page, totalRows: transactionsResponse.totalRows, totalPages: transactionsResponse.totalPages })
        }, [pagination, searchText, filters, categoryIds])

    const loadMoreTransactions = useCallback(async () => {
        if (pagination.page >= pagination.totalPages) return
        await fetchTransactions({ page: pagination.page + 1 })
    }, [pagination])

    const handleFilters = ({ key, value }: HandleFiltersParams) => {
        setFilters((prev) => ({ ...prev, [key]: value }))
    }

    const handleCategoryFilter = (categoryId: number) => {
        setFilters((prev) => ({
            ...prev,
            categoryIds: {
                ...prev.categoryIds,
                [categoryId]: !Boolean(prev.categoryIds[categoryId])
            }
        }))
    }

    const resetFilter = useCallback(async () => {
        setFilters(filterInitialValues)
        setSearchText("")

        const transactionsResponse = await transactionService.getTransactions({
            page: 1,
            perPage: pagination.perPage,
            searchText: "",
            categoryIds: []
        })

        setTransactions(transactionsResponse.data)
        setTotalTransactions(transactionsResponse.totalTransactions)
        setPagination({
            ...pagination,
            page: 1,
            totalPages: transactionsResponse.totalPages,
            totalRows: transactionsResponse.totalRows
        })

    }, [])

    return (
        <TransactionContext.Provider
            value={{
                fetchCategories,
                categories,
                createNewTransaction,
                updateTransaction,
                deleteTransaction,
                fetchTransactions,
                totalTransactions,
                refreshTransaction,
                handleLoadings,
                loadings,
                transactions,
                loadMoreTransactions,
                pagination,
                setSearchText,
                searchText,
                filters,
                handleFilters,
                handleCategoryFilter,
                resetFilter
            }}
        >
            {children}
        </TransactionContext.Provider>
    )
}

export const useTransactionContext = () => {
    return useContext(TransactionContext)
}