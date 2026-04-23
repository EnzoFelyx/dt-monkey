import { useSnackbarContext } from "@/context/snackbar.context"
import { AppError } from "@/shared/helpers/AppError"

export const useErrorHandler = () => {

    const { notify } = useSnackbarContext()

    const handleError = (error: unknown, defaultMessage?: string) => {
        const isAppError = error instanceof AppError
        const message = isAppError ? error.message : defaultMessage || "Ocorreu um erro inesperado"

        notify({
            message,
            messageType: "ERROR"
        })
    }

    return {
        handleError
    }
}