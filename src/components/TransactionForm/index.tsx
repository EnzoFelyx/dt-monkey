import { useBottomSheetContext } from "@/context/bottomsheet.context"
import { useSnackbarContext } from "@/context/snackbar.context"
import { colors } from "@/shared/colors"
import { useErrorHandler } from "@/shared/hooks/useErrorHandler"
import { createTransaction } from "@/shared/interfaces/https/create-transaction"
import { ListRefreshError } from "@/shared/helpers/ListRefreshError"
import { MaterialIcons } from "@expo/vector-icons"
import { BottomSheetTextInput } from "@gorhom/bottom-sheet"
import { FC, useState } from "react"
import { ActivityIndicator, Text, TouchableOpacity, View } from "react-native"
import CurrencyInput from "react-native-currency-input"
import * as Yup from "yup"
import { Button } from "../Button"
import { ErrorMessage } from "../ErrorMessage"
import { SelectCategoryModal } from "../SelectCategoryModal"
import { TransactionTypeSelector } from "../SelectType"
import { TransactionSchema } from "./schema"

type ValidationErrors = Partial<Record<keyof createTransaction, string>>

interface Props {
    title: string
    submitLabel: string
    successMessage: string
    failureMessage: string
    initialValues: createTransaction
    onSubmit: (transaction: createTransaction) => Promise<void>
}

/** Formulário do painel, usado para criar e para editar uma transação */
export const TransactionForm: FC<Props> = ({
    title,
    submitLabel,
    successMessage,
    failureMessage,
    initialValues,
    onSubmit
}) => {

    const { closeBottomSheet } = useBottomSheetContext()
    const { notify } = useSnackbarContext()
    const { handleError } = useErrorHandler()

    const [loading, setLoading] = useState(false)
    const [validationErrors, setValidationErrors] = useState<ValidationErrors>({})
    const [transaction, setTransaction] = useState<createTransaction>(initialValues)

    const setTransactionData = (key: keyof createTransaction, value: string | number) => {
        setTransaction(prev => ({ ...prev, [key]: value }))
        setValidationErrors(prev => ({ ...prev, [key]: undefined }))
    }

    const handleSubmit = async () => {
        try {
            setLoading(true)
            await TransactionSchema.validate(transaction, { abortEarly: false })
            await onSubmit(transaction)
            closeBottomSheet()
            notify({ message: successMessage, messageType: "SUCCESS" })
        } catch (error) {
            if (error instanceof Yup.ValidationError) {
                const errors: ValidationErrors = {}
                error.inner.forEach(({ path, message }) => {
                    if (path) errors[path as keyof createTransaction] = message
                })
                setValidationErrors(errors)
            } else {
                // Já foi gravada: com o painel aberto, a pessoa poderia gravar de novo
                if (error instanceof ListRefreshError) closeBottomSheet()
                handleError(error, failureMessage)
            }
        } finally {
            setLoading(false)
        }
    }

    return (
        <View className="px-8 py-5">
            <View className="w-full flex-row items-center justify-between">
                <Text className="text-white text-xl font-bold">{title}</Text>
                <TouchableOpacity onPress={closeBottomSheet} accessibilityRole="button" accessibilityLabel="Fechar">
                    <MaterialIcons name="close" color={colors.gray[700]} size={20} />
                </TouchableOpacity>
            </View>

            <View className="flex-1 mt-8 mb-8">
                {/* Com este campo, o painel sobe junto com o teclado */}
                <BottomSheetTextInput
                    placeholder="Descrição"
                    placeholderTextColor={colors.gray[700]}
                    value={transaction.description}
                    onChangeText={text => setTransactionData("description", text)}
                    className="text-white text-base h-[50px] bg-background-primary my-2 rounded-[6] pl-4"
                />
                {validationErrors.description && <ErrorMessage>{validationErrors.description}</ErrorMessage>}

                <CurrencyInput
                    renderTextInput={props => <BottomSheetTextInput {...props} />}
                    placeholder="Valor"
                    prefix="R$ "
                    delimiter="."
                    separator=","
                    precision={2}
                    minValue={0}
                    placeholderTextColor={colors.gray[700]}
                    value={transaction.value}
                    onChangeValue={value => setTransactionData("value", value ?? 0)}
                    className="text-white text-base h-[50px] bg-background-primary my-2 rounded-[6] pl-4"
                />
                {validationErrors.value && <ErrorMessage>{validationErrors.value}</ErrorMessage>}

                <SelectCategoryModal
                    selectedCategory={transaction.categoryId}
                    onSelect={categoryId => setTransactionData("categoryId", categoryId)}
                />
                {validationErrors.categoryId && <ErrorMessage>{validationErrors.categoryId}</ErrorMessage>}

                <TransactionTypeSelector
                    typeId={transaction.typeId}
                    setTransactionType={typeId => setTransactionData("typeId", typeId)}
                />
                {validationErrors.typeId && <ErrorMessage>{validationErrors.typeId}</ErrorMessage>}

                <View className="my-4">
                    <Button onPress={handleSubmit} disabled={loading} accessibilityLabel={submitLabel}>
                        {loading ? <ActivityIndicator color={colors.white} /> : submitLabel}
                    </Button>
                </View>
            </View>
        </View>
    )
}
