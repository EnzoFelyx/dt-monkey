import { Header } from "@/components/Header"
import { useTransactionContext } from "@/context/transactions.context"
import { useErrorHandler } from "@/shared/hooks/useErrorHandler"
import { use, useEffect } from "react"
import { FlatList, RefreshControl } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { ListHeader } from "./ListHeader"
import { TransactionCard } from "./TransactionCard"

export const Home = () => {

    const { fetchCategories, fetchTransactions, transactions, refreshTransaction, loading } = useTransactionContext()
    const { handleError } = useErrorHandler()

    const handleFetchCategories = async () => {
        try {
            await fetchCategories()
        } catch (error) {
            handleError(error, "Falha ao buscar as categorias")
        }
    }

    useEffect(() => {
        (async () => {
            await Promise.all([
                handleFetchCategories(),
                fetchTransactions()
            ])
        })()
    }, []) //realiza a busca das categorias e transações ao montar o componente simultaneamente

    return (
        <SafeAreaView className="flex-1 bg-background-primary">
            <FlatList
                className="bg-background-secondary"
                data={transactions}
                keyExtractor={(item) => `transaction-${item.id}`}
                renderItem={({ item }) => <TransactionCard transaction={item} />}
                ListHeaderComponent={ListHeader}
                refreshControl={
                    <RefreshControl
                        onRefresh={refreshTransaction}
                        refreshing={loading}
                    />
                }
            />
        </SafeAreaView>
    )
}