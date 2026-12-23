import { useSnackbarContext } from "@/context/snackbar.context"
import { useKeyboardHeight } from "@/shared/hooks/useKeyboardHeight"
import { Text, View } from "react-native"

const BOTTOM_SPACING = 40

export const Snackbar = () => {

    const { message, type } = useSnackbarContext()
    const keyboardHeight = useKeyboardHeight()

    if(!message || !type) return <></>

    const bgColor = `${type === "SUCCESS" ? "bg-accent-brand-background-primary" : "bg-accent-red-background-primary"}`

    return (
        <View
            className={`absolute self-center w-[90%] h-[50px] rounded-xl ${bgColor} justify-center z-10 p-2 pl-4`}
            // Com o teclado aberto, o aviso sobe para não ficar atrás dele
            style={{ bottom: keyboardHeight + BOTTOM_SPACING }}
        >
            <Text className="text-white text-sm font-bold">{message}</Text>
        </View>
    )
}