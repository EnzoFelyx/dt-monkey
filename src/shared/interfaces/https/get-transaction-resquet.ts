import { TotalTransaction } from "../total-transaction"
import { Transaction } from "../transaction-request"

export interface Pagination {
    page: number
    perPage: number
    totalRows?: number
    totalPages: number
}

export interface GetTransactionParams {
    page: number
    perPage: number
    from?: Date
    to?: Date
    typeId?: number
    categoryIds?: number[]
    searchText?: string
}

export interface GetTransactionResponse {
    data: Transaction[]
    totalRows: number;
    totalPages: number;
    page: number;
    perPage: number;
    totalTransactions: TotalTransaction
}

export interface Filters {
    from?: Date
    to?: Date
    typeId?: number
    categoryIds: Record<number, boolean>
}