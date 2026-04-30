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
            await handleFetchCategories()
            await fetchTransactions()
        })()
    }, [])

    return (
        <SafeAreaView className="flex-1 bg-background-secondary">
            <FlatList
                data={[]}
                /* keyExtractor={(item) => item.id} */
                renderItem={({ }) => (
                    <></>
                )}
                ListHeaderComponent={ListHeader}
            />
        </SafeAreaView>
    )
}