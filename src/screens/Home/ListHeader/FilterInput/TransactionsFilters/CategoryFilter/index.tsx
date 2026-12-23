import { useTransactionContext } from "@/context/transactions.context"
import Checkbox from "expo-checkbox"
import { FC } from "react"
import { Text, TouchableOpacity, View } from "react-native"
import { FilterFieldProps } from "../types"

export const CategoryFilter: FC<FilterFieldProps> = ({ filters, onChange }) => {

    const { categories } = useTransactionContext()

    const toggleCategory = (categoryId: number) => {
        onChange({
            categoryIds: { ...filters.categoryIds, [categoryId]: !filters.categoryIds[categoryId] }
        })
    }

    return (
        <View className="mb-6">
            <Text className="text-base font-medium mb-5 text-gray-600">Categorias</Text>
            {
                categories.map(({ id, name }) => (
                    <TouchableOpacity
                        className="flex-row items-center py-2"
                        key={`category-${id}`}
                        onPress={() => toggleCategory(id)}
                        accessibilityRole="checkbox"
                        accessibilityLabel={name}
                        accessibilityState={{ checked: Boolean(filters.categoryIds[id]) }}
                    >
                        <Checkbox
                            onValueChange={() => toggleCategory(id)}
                            value={Boolean(filters.categoryIds[id])}
                            className="mr-4"
                        />
                        <Text className="text-white text-lg">{name}</Text>
                    </TouchableOpacity>
                ))
            }
        </View>
    )
}