import { useBottomSheetContext } from "@/context/bottomsheet.context"
import { colors } from "@/shared/colors"
import { MaterialIcons } from "@expo/vector-icons"
import { Text, TouchableOpacity, View } from "react-native"
import { DateFilter } from "./DateFilter"
import { CategoryFilter } from "./CategoryFilter"
import { TypeFilter } from "./TypeFilter"

export const TransactionsFilter = () => {

    const { closeBottomSheet } = useBottomSheetContext()

    return (
        <View className="flex-1 bg-gray[1000] p-6">
            <View className="flex-row justify-between">
                <Text className="text-xl font-bold mb-5 text-white">Filtrar transações</Text>
                <TouchableOpacity onPress={closeBottomSheet}>
                    <MaterialIcons name="close" size={20} color={colors.gray[600]} />
                </TouchableOpacity>
            </View>
            <DateFilter />
            <CategoryFilter />
            <TypeFilter />
        </View>
    )
}