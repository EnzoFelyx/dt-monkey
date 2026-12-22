import { Button } from "@/components/Button"
import { useBottomSheetContext } from "@/context/bottomsheet.context"
import { useTransactionContext } from "@/context/transactions.context"
import { colors } from "@/shared/colors"
import { useErrorHandler } from "@/shared/hooks/useErrorHandler"
import { MaterialIcons } from "@expo/vector-icons"
import { Text, TouchableOpacity, View } from "react-native"
import { CategoryFilter } from "./CategoryFilter"
import { DateFilter } from "./DateFilter"
import { TypeFilter } from "./TypeFilter"

export const TransactionsFilter = () => {

    const { closeBottomSheet } = useBottomSheetContext()

    const { fetchTransactions, handleLoadings, resetFilter } = useTransactionContext()
    const { handleError } = useErrorHandler()

    const handleFetchTransactions = async () => {
        try {
            handleLoadings({ key: 'refresh', value: true })
            await fetchTransactions({ page: 1 })
        } catch (error) {
            handleError(error, "Falha ao aplicar filtros")
        } finally {
            handleLoadings({ key: 'refresh', value: false })
            closeBottomSheet()
        }
    }

    const handleResetFilters = async () => {
        try {
            handleLoadings({ key: 'refresh', value: true })
            await resetFilter()
        } catch (error) {
            handleError(error, "Falha ao limpar filtros")
        } finally {
            handleLoadings({ key: 'refresh', value: false })
            closeBottomSheet()
        }
    }

    return (
        <View className="flex-1 bg-gray[1000] p-6">
            <View className="flex-row justify-between">
                <Text className="text-xl font-bold mb-5 text-white">Filtrar transações</Text>
                <TouchableOpacity onPress={closeBottomSheet} accessibilityRole="button" accessibilityLabel="Fechar">
                    <MaterialIcons name="close" size={20} color={colors.gray[600]} />
                </TouchableOpacity>
            </View>
            <DateFilter />
            <CategoryFilter />
            <TypeFilter />

            <View className="flex-row gap-4 mt-8">
                <Button
                    onPress={handleResetFilters}
                    widthFull={false}
                    className="flex-1"
                    mode="outiline"
                >
                    Limpar Filtros
                </Button>
                <Button
                    onPress={handleFetchTransactions}
                    widthFull={false}
                    className="flex-1"
                >
                    Filtrar
                </Button>

            </View>

        </View>
    )
}