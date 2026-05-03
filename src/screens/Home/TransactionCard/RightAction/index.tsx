import { colors } from "@/shared/colors"
import { useErrorHandler } from "@/shared/hooks/useErrorHandler"
import * as transactionService from "@/shared/services/dt-money/transaction.service"
import { MaterialIcons } from "@expo/vector-icons"
import { FC, useState } from "react"
import { TouchableOpacity } from "react-native"
import { DeleteModal } from "./DeleteModal"
import { useSnackbarContext } from "@/context/snackbar.context"

interface Props {
    transactionID: number
}

export const RightAction: FC<Props> = ({ transactionID }) => {

    const [modalVisible, setModalVisible] = useState(false)

    const [loading, setLoading] = useState(false)
    const { notify } = useSnackbarContext()

    const showModal = () => setModalVisible(true)

    const hideModal = () => setModalVisible(false)

    const { handleError } = useErrorHandler()

    const HandleDeleteTransaction = async () => {
        try {
            setLoading(true)
            await transactionService.deleteTransaction(transactionID)
            hideModal()
            notify({
                message: "Transação deletada com sucesso",
                messageType: "SUCCESS"
            })
        } catch (error) {
            handleError(error, "Falha ao deletar a transação")
        } finally {
            setLoading(false)
        }
    }


    return (
        <>
            <TouchableOpacity
                activeOpacity={0.8}
                onPress={showModal}
                className="h-[140] bg-accent-red-background-primary w-[80] rounded-r-[6] items-center justify-center"
            >
                <MaterialIcons
                    name="delete-outline"
                    color={colors.white}
                    size={30}
                />
            </TouchableOpacity>

            <DeleteModal
                visible={modalVisible}
                hideModal={hideModal}
                handleDeleteTransaction={HandleDeleteTransaction}
                loading={loading}
            />
            
        </>
    )
}