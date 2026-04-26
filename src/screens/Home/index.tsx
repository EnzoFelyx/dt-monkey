import { Header } from "@/components/Header"
import { useTransactionContext } from "@/context/transactions.context"
import { useErrorHandler } from "@/shared/hooks/useErrorHandler"
import { use, useEffect } from "react"
import { SafeAreaView } from "react-native-safe-area-context"

export const Home = () => {

    const { fetchCategories } = useTransactionContext()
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
        })()
    }, [])

    return (
        <SafeAreaView className="flex-1 bg-background-primary">
            <Header />
        </SafeAreaView>
    )
}