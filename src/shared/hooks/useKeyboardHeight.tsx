import { useEffect, useState } from "react"
import { Keyboard } from "react-native"

/** Altura do teclado aberto, ou 0 quando ele está fechado */
export const useKeyboardHeight = () => {

    const [keyboardHeight, setKeyboardHeight] = useState(0)

    useEffect(() => {
        const keyboardShowListener = Keyboard.addListener("keyboardDidShow", ({ endCoordinates }) => {
            setKeyboardHeight(endCoordinates.height)
        })

        const keyboardHideListener = Keyboard.addListener("keyboardDidHide", () => {
            setKeyboardHeight(0)
        })

        return () => {
            keyboardHideListener.remove()
            keyboardShowListener.remove()
        }
    }, [])

    return keyboardHeight
}
