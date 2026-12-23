import { useBottomSheetContext } from "@/context/bottomsheet.context"
import { useTransactionContext } from "@/context/transactions.context"
import { colors } from "@/shared/colors"
import { useErrorHandler } from "@/shared/hooks/useErrorHandler"
import { MaterialIcons } from "@expo/vector-icons"
import { useEffect, useRef, useState } from "react"
import { Text, TextInput, TouchableOpacity, View } from "react-native"
import { TransactionsFilter } from "./TransactionsFilters"

export const FilterInput = () => {

    const { pagination, setSearchText, searchText, fetchTransactions } = useTransactionContext()

    const { handleError } = useErrorHandler()

    const { openBottomSheet } = useBottomSheetContext()

    const [text, setText] = useState("")

    useEffect(() => {
        const handler = setTimeout(() => {
            setSearchText(text)
        }, 500)
        return () => clearTimeout(handler)
    }, [text])

    // "Limpar Filtros" zera a busca no contexto, e o campo acompanha
    useEffect(() => {
        if (!searchText) setText("")
    }, [searchText])

    // A primeira lista é buscada pela Home: aqui, só quando o texto muda
    const lastSearchText = useRef(searchText)

    useEffect(() => {
        if (searchText === lastSearchText.current) return
        lastSearchText.current = searchText;

        (async () => {
            try {
                await fetchTransactions()
            } catch (error) {
                handleError(error, "Não foi possível buscar as transações")
            }
        })()
    }, [searchText])

    return (
        <View className="w-[90%] self-center mb-4">
            <View className="w-full flex-row justify-between items-center mt-4 mb-3">
                <Text className="text-white text-xl font-bold">Transações</Text>
                <Text className="text-gray-700 text-base">
                    {pagination.totalRows} {pagination.totalRows === 1 ? "Item" : "Itens"}
                </Text>
            </View>
            <View className="flex-row items-center justify-between h-16">
                <TextInput
                    className="h-[50] text-white w-full bg-background-primary text-lg pl-4"
                    placeholderTextColor={colors.gray[600]}
                    placeholder="Busque uma transação"
                    value={text}
                    onChangeText={setText}
                />
                <TouchableOpacity
                    onPress={() => openBottomSheet(<TransactionsFilter />, 1)}
                    className="absolute right-0"
                    accessibilityRole="button"
                    accessibilityLabel="Filtrar"
                >
                    <MaterialIcons
                        name="filter-list"
                        size={26}
                        color={colors["accent-brand-light"]}
                        className="mr-3"
                    />
                </TouchableOpacity>
            </View>
        </View>
    )
}