import { TransactionTypes } from "@/shared/enums/transaction-types"
import Checkbox from "expo-checkbox"
import { FC } from "react"
import { Text, TouchableOpacity, View } from "react-native"
import { FilterFieldProps } from "../types"

export const TypeFilter: FC<FilterFieldProps> = ({ filters, onChange }) => {

    const toggleType = (typeId: TransactionTypes) => {
        onChange({ typeId: filters.typeId === typeId ? undefined : typeId })
    }


    return (
        <View className="mb-6">
            <Text className="text-base font-medium mb-5 text-gray-600">Tipo de transação</Text>

            <TouchableOpacity
                onPress={() => toggleType(TransactionTypes.REVENUE)}
                accessibilityRole="checkbox"
                accessibilityLabel="Entrada"
                accessibilityState={{ checked: filters.typeId === TransactionTypes.REVENUE }}
                className="flex-row items-center py-2"
            >
                <Checkbox
                    value={filters.typeId === TransactionTypes.REVENUE}
                    onValueChange={() => toggleType(TransactionTypes.REVENUE)}
                    className="mr-4"
                />
                <Text className="text-lg text-white">Entrada</Text>
            </TouchableOpacity>

            <TouchableOpacity
                onPress={() => toggleType(TransactionTypes.EXPENSE)}
                accessibilityRole="checkbox"
                accessibilityLabel="Saída"
                accessibilityState={{ checked: filters.typeId === TransactionTypes.EXPENSE }}
                className="flex-row items-center py-2"
            >
                <Checkbox
                    value={filters.typeId === TransactionTypes.EXPENSE}
                    onValueChange={() => toggleType(TransactionTypes.EXPENSE)}
                    className="mr-4"
                />
                <Text className="text-lg text-white">Saída</Text>
            </TouchableOpacity>
        </View>
    )
}