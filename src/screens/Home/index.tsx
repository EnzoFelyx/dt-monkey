import { Header } from "@/components/Header"
import { useTransactionContext } from "@/context/transactions.context"
import { useErrorHandler } from "@/shared/hooks/useErrorHandler"
import { use, useEffect } from "react"
import { FlatList, RefreshControl } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { ListHeader } from "./ListHeader"
import { TransactionCard } from "./TransactionCard"

export const Home = () => {

    const { fetchCategories, fetchTransactions, transactions, refreshTransaction, loading, loadMoreTransactions } = useTransactionContext()
    const { handleError } = useErrorHandler()

    const handleFetchCategories = async () => {
        try {
            await fetchCategories()
        } catch (error) {
            handleError(error, "Falha ao buscar as categorias")
        }
    }

    const handleFetchInitialTransactions = async () => {
        try {
            await fetchTransactions({ page: 1 })
        } catch (error) {
            handleError(error, "Não foi possível carregar transações")
        }
    }

    const handleLoadMoreTransaction = async () => {
        try {
            await loadMoreTransactions()
        } catch (error) {
            handleError(error, "Não foi possível carregar novas transações")
        }
    }

    const handleRefreshTransactions = async () => {
        try {
            await refreshTransaction()
        } catch (error) {
            handleError(error, "Não foi possível recarregar as transações")
        }
    }

    useEffect(() => {
        (async () => {
            await Promise.all([
                handleFetchCategories(),
                handleFetchInitialTransactions()
            ])
        })()
    }, []) //realiza a busca das categorias e transações ao montar o componente simultaneamente

    return (
        <SafeAreaView className="flex-1 bg-background-primary">
            <FlatList
                className="bg-background-secondary"
                data={transactions}
                showsVerticalScrollIndicator={false}
                keyExtractor={(item) => `transaction-${item.id}`}
                renderItem={({ item }) => <TransactionCard transaction={item} />}
                ListHeaderComponent={ListHeader}
                onEndReached={handleLoadMoreTransaction}
                onEndReachedThreshold={0.5}
                refreshControl={
                    <RefreshControl
                        onRefresh={handleRefreshTransactions}
                        refreshing={loading}
                    />
                }
            />
        </SafeAreaView>
    )
}