import { useBottomSheetContext } from "@/context/bottomsheet.context"
import { colors } from "@/shared/colors"
import { createTransaction } from "@/shared/interfaces/https/create-transaction"
import { MaterialIcons } from "@expo/vector-icons"
import { useState } from "react"
import { Text, TextInput, TouchableOpacity, View } from "react-native"
import CurrencyInput from "react-native-currency-input"
import { SelectCategoryModal } from "../SelectCategoryModal"
import { TransactionTypeSelector } from "../SelectType"

export const NewTransaction = () => {

    const { closeBottomSheet } = useBottomSheetContext()

    const [transaction, setTransaction] = useState<createTransaction>({
        categoryId: 0,
        description: '',
        typeId: 0,
        value: 0
    })

    const setTransactionData = (key: keyof createTransaction, value: string | number) => {
        setTransaction(prev => ({
            ...prev,
            [key]: value
        }))
    }

    return (
        <View className="px-8 py-5">
            <View className="w-full flex-row items-center justify-between">
                <Text className="text-white text-xl font-bold">
                    Nova transação
                </Text>
                <TouchableOpacity onPress={closeBottomSheet}>
                    <MaterialIcons name="close" color={colors.gray[700]} size={20} />
                </TouchableOpacity>
            </View>

            <View className="flex-1 mt-8 mb-8">

                <TextInput
                    placeholder="Descrição"
                    placeholderTextColor={colors.gray[700]}
                    value={transaction.description}
                    onChangeText={text => setTransactionData('description', text)}
                    className="text-white text-base h-[50px] bg-background-primary my-2 rounded-[6] pl-4"
                />

                <CurrencyInput
                    placeholder="Valor"
                    prefix="R$ "
                    delimiter="."
                    separator=","
                    precision={2}
                    minValue={0}
                    placeholderTextColor={colors.gray[700]}
                    value={transaction.value}
                    onChangeValue={(value) => setTransactionData('value', value ?? 0)}
                    className="text-white text-base h-[50px] bg-background-primary my-2 rounded-[6] pl-4"
                />

                <SelectCategoryModal
                    selectedCategory={transaction.categoryId}
                    onSelect={(categoryId) => setTransactionData("categoryId", categoryId)}
                />

                <TransactionTypeSelector
                    typeId={transaction.typeId}
                    setTransactionType={(typeId) => setTransactionData('typeId', typeId)}
                />

            </View>
        </View>
    )
}