import { useBottomSheetContext } from "@/context/bottomsheet.context"
import { colors } from "@/shared/colors"
import { createTransaction } from "@/shared/interfaces/https/create-transaction"
import { MaterialIcons } from "@expo/vector-icons"
import { useState } from "react"
import { ActivityIndicator, Text, TextInput, TouchableOpacity, View } from "react-native"
import CurrencyInput from "react-native-currency-input"
import { SelectCategoryModal } from "../SelectCategoryModal"
import { TransactionTypeSelector } from "../SelectType"
import { TransactionSchema } from "./schema"
import * as Yup from "yup"
import { Button } from "../Button"
import { ErrorMessage } from "../ErrorMessage"
import { useTransactionContext } from "@/context/transactions.context"
import { useErrorHandler } from "@/shared/hooks/useErrorHandler"

type ValidationErrors = Partial<Record<keyof createTransaction, string>>

export const NewTransaction = () => {

    const { closeBottomSheet } = useBottomSheetContext()

    const { createNewTransaction } = useTransactionContext()
    const { handleError } = useErrorHandler()

    const [loading, setLoading] = useState(false)

    const [validationErrors, setValidationErrors] = useState<ValidationErrors | null>(null)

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
        setValidationErrors(prev => ({ ...prev, [key]: undefined }))
    }

    const handleCreateTransaction = async () => {
        try {
            setLoading(true)
            await TransactionSchema.validate(transaction, {
                abortEarly: false
            })
            await createNewTransaction(transaction)
            closeBottomSheet()
        } catch (error) {
            if (error instanceof Yup.ValidationError) {
                const erros: ValidationErrors = {}
                error.inner.forEach(err => {
                    if (err.path) {
                        erros[err.path as keyof createTransaction] = err.message
                    }
                })
                setValidationErrors(erros)
            } else {
                handleError(error, "Falha ao criar transação")
            }
        } finally {
            setLoading(false)
        }
    }

    return (
        <View className="px-8 py-5">
            <View className="w-full flex-row items-center justify-between">
                <Text className="text-white text-xl font-bold">
                    Nova transação
                </Text>
                <TouchableOpacity onPress={closeBottomSheet} accessibilityRole="button" accessibilityLabel="Fechar">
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
                {
                    validationErrors?.description && (
                        <ErrorMessage>{validationErrors.description}</ErrorMessage>
                    )
                }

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

                {
                    validationErrors?.value && (
                        <ErrorMessage>{validationErrors.value}</ErrorMessage>
                    )
                }

                <SelectCategoryModal
                    selectedCategory={transaction.categoryId}
                    onSelect={(categoryId) => setTransactionData("categoryId", categoryId)}
                />

                {
                    validationErrors?.categoryId && (
                        <ErrorMessage>{validationErrors.categoryId}</ErrorMessage>
                    )
                }

                <TransactionTypeSelector
                    typeId={transaction.typeId}
                    setTransactionType={(typeId) => setTransactionData('typeId', typeId)}
                />

                {
                    validationErrors?.typeId && (
                        <ErrorMessage>{validationErrors.typeId}</ErrorMessage>
                    )
                }


                <View className="my-4">
                    <Button
                        onPress={handleCreateTransaction}
                        disabled={loading}
                    >
                        {loading ? <ActivityIndicator color={colors.white} /> : "Registrar"}
                    </Button>
                </View>

            </View>
        </View>
    )
}