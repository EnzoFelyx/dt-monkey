import { ListRefreshError } from "@/shared/helpers/ListRefreshError"
import { createTransaction } from "@/shared/interfaces/https/create-transaction"
import { Filters, GetTransactionParams, Pagination } from "@/shared/interfaces/https/get-transaction-resquet"
import { TransactionCategory } from "@/shared/interfaces/https/transaction-category-response"
import { updateTransaction } from "@/shared/interfaces/https/update-transaction"
import { TotalTransaction } from "@/shared/interfaces/total-transaction"
import { Transaction } from "@/shared/interfaces/transaction-request"
import * as transactionService from "@/shared/services/dt-money/transaction.service"
import { createContext, FC, PropsWithChildren, useCallback, useContext, useMemo, useRef, useState } from "react"

const filterInitialValues: Filters = {
    categoryIds: {},
    typeId: undefined,
    from: undefined,
    to: undefined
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

export type TransactionContextType = {
    fetchCategories: () => Promise<void>
    categories: TransactionCategory[]
    createNewTransaction: (transaction: createTransaction) => Promise<void>
    updateTransaction: (transaction: updateTransaction) => Promise<void>
    deleteTransaction: (transactionId: number) => Promise<void>
    fetchTransactions: () => Promise<void>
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
    applyFilters: (filters: Filters) => Promise<void>
    resetFilter: () => Promise<void>
}

const getSelectedCategoryIds = (filters: Filters) =>
    Object.entries(filters.categoryIds)
        .filter(([, selected]) => selected)
        .map(([categoryId]) => Number(categoryId))

export const TransactionContext = createContext({} as TransactionContextType)

export const TransactionContextProvide: FC<PropsWithChildren> = ({ children }) => {

    const [categories, setCategories] = useState<TransactionCategory[]>([])
    const [transactions, setTransactions] = useState<Transaction[]>([])

    const [searchText, setSearchText] = useState("")

    // Só os filtros já aplicados: a escolha em andamento fica no painel
    const [filters, setFilters] = useState<Filters>(filterInitialValues)

    const [loadings, setLoadings] = useState<Loadings>({
        initial: true,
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

    const categoryIds = useMemo(() => getSelectedCategoryIds(filters), [filters])

    const lastListRequest = useRef(0)
    const isReplacingList = useRef(false)

    /** Busca a lista do início. Devolve null quando outro pedido mais novo já tomou o lugar deste. */
    const requestList = useCallback(async (params: GetTransactionParams) => {
        const request = ++lastListRequest.current
        const isLatest = () => request === lastListRequest.current
        isReplacingList.current = true
        try {
            const transactionsResponse = await transactionService.getTransactions(params)
            return isLatest() ? transactionsResponse : null
        } catch (error) {
            if (isLatest()) throw error
            return null
        } finally {
            if (isLatest()) isReplacingList.current = false
        }
    }, [])

    const handleLoadings = ({ key, value }: HandleLoadingParams) => setLoadings((prevValue) => ({ ...prevValue, [key]: value }))

    const refreshTransaction = useCallback(async () => {

        const { page, perPage } = pagination

        const transactionsResponse = await requestList({
            page: 1,
            perPage: page * perPage,
            searchText,
            ...filters,
            categoryIds
        })
        if (!transactionsResponse) return

        setTransactions(transactionsResponse.data)
        setTotalTransactions(transactionsResponse.totalTransactions)
        setPagination({
            ...pagination,
            page,
            // A API calcula o total com o perPage ampliado acima, então é refeito com o da lista
            totalPages: Math.ceil(transactionsResponse.totalRows / perPage),
            totalRows: transactionsResponse.totalRows
        })
    }, [pagination, searchText, filters, categoryIds, requestList])

    const fetchCategories = async () => {
        const categoriesResponse = await transactionService.getTransactionCategories()
        setCategories(categoriesResponse)
    }

    const refreshAfterChange = async (failureMessage: string) => {
        try {
            await refreshTransaction()
        } catch {
            throw new ListRefreshError(failureMessage)
        }
    }

    const createNewTransaction = async (transaction: createTransaction) => {
        await transactionService.createNewTransaction(transaction)
        await refreshAfterChange("Transação salva, mas a lista não atualizou")
    }

    const updateTransaction = async (transaction: updateTransaction) => {
        await transactionService.updateTranasction(transaction)
        await refreshAfterChange("Transação salva, mas a lista não atualizou")
    }

    const deleteTransaction = async (transactionId: number) => {
        await transactionService.deleteTransaction(transactionId)
        await refreshAfterChange("Transação apagada, mas a lista não atualizou")
    }

    const fetchFirstPage = useCallback(async (params: Omit<GetTransactionParams, "page" | "perPage">) => {
        const transactionsResponse = await requestList({ page: 1, perPage: pagination.perPage, ...params })
        if (!transactionsResponse) return

        setTransactions(transactionsResponse.data)
        setTotalTransactions(transactionsResponse.totalTransactions)
        setPagination((prevState) => ({
            ...prevState,
            page: 1,
            totalRows: transactionsResponse.totalRows,
            totalPages: transactionsResponse.totalPages
        }))
    }, [pagination.perPage, requestList])

    const fetchTransactions = useCallback(
        () => fetchFirstPage({ searchText, ...filters, categoryIds }),
        [fetchFirstPage, searchText, filters, categoryIds])

    const loadMoreTransactions = useCallback(async () => {
        if (isReplacingList.current || pagination.page >= pagination.totalPages) return

        const currentList = lastListRequest.current
        const page = pagination.page + 1
        const transactionsResponse = await transactionService.getTransactions({
            page,
            perPage: pagination.perPage,
            searchText,
            ...filters,
            categoryIds
        })
        // A lista mudou enquanto a página carregava, então esta página é da lista antiga
        if (currentList !== lastListRequest.current) return

        setTransactions((prevState) => [...prevState, ...transactionsResponse.data])
        setTotalTransactions(transactionsResponse.totalTransactions)
        setPagination((prevState) => ({
            ...prevState,
            page,
            totalRows: transactionsResponse.totalRows,
            totalPages: transactionsResponse.totalPages
        }))
    }, [pagination, searchText, filters, categoryIds])

    const applyFilters = useCallback(async (newFilters: Filters) => {
        setFilters(newFilters)
        await fetchFirstPage({ searchText, ...newFilters, categoryIds: getSelectedCategoryIds(newFilters) })
    }, [fetchFirstPage, searchText])

    const resetFilter = useCallback(async () => {
        setFilters(filterInitialValues)
        setSearchText("")
        await fetchFirstPage({ searchText: "", categoryIds: [] })
    }, [fetchFirstPage])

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
                applyFilters,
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