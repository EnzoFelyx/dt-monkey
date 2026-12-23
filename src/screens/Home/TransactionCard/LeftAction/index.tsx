
import { useBottomSheetContext } from "@/context/bottomsheet.context"
import { colors } from "@/shared/colors"
import { Transaction } from "@/shared/interfaces/transaction-request"
import { MaterialIcons } from "@expo/vector-icons"
import { FC } from "react"
import { View } from "react-native"
import { Pressable } from "react-native-gesture-handler"
import { EditTransaction } from "./EditTransaction"

interface Params {
    transaction: Transaction
    closeActions: () => void
}

export const LeftAction: FC<Params> = ({ transaction, closeActions }) => {

    const { openBottomSheet } = useBottomSheetContext()

    return (
        <Pressable
            accessibilityRole="button"
            accessibilityLabel="Editar"
            onPress={() => {
                closeActions()
                openBottomSheet(<EditTransaction transaction={transaction}/>, 1)
            }}
        >
            <View className="h-full bg-accent-blue-dark w-[80] rounded-l-[6] items-center justify-center">
                <MaterialIcons name="edit" color={colors.white} size={30} />
            </View>
        </Pressable>
    )
}