import { Header } from "@/components/Header"
import { useTransactionContext } from "@/context/transactions.context"
import { useErrorHandler } from "@/shared/hooks/useErrorHandler"
import { use, useEffect } from "react"
import { FlatList } from "react-native"
import { SafeAreaView } from "react-native-safe-area-context"
import { ListHeader } from "./ListHeader"

export const Home = () => {

    const { fetchCategories, fetchTransactions } = useTransactionContext()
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
                data={[]}
                className="bg-background-secondary"
                /* keyExtractor={(item) => item.id} */
                renderItem={({ }) => (
                    <></>
                )}
                ListHeaderComponent={ListHeader}
            />
        </SafeAreaView>
    )
}