import { createContext, FC, PropsWithChildren, useContext, useEffect, useRef, useState } from "react";

const VISIBLE_TIME_MS = 3000

export type SnackbarMessageType = "ERROR" | "SUCCESS"

interface NotifyMessageParms {
    message: string
    messageType: SnackbarMessageType
}

export type SnackbarType = {
    message: string | null
    type: SnackbarMessageType | null
    notify: (params: NotifyMessageParms) => void
}

const SnackbarContext = createContext({} as SnackbarType)

export const SnackbarContextProvider: FC<PropsWithChildren> = ({ children }) => {

    const [message, setMessage] = useState<string | null>(null)
    const [type, setType] = useState<SnackbarMessageType | null>(null)

    const hideTimer = useRef<ReturnType<typeof setTimeout>>(undefined)

    useEffect(() => () => clearTimeout(hideTimer.current), [])

    const notify = ({message, messageType}: NotifyMessageParms) => {
        setMessage(message)
        setType(messageType)
        // Sem isto, o tempo do aviso anterior apagaria este antes da hora
        clearTimeout(hideTimer.current)
        hideTimer.current = setTimeout(() => {
            setMessage(null)
            setType(null)
        }, VISIBLE_TIME_MS)
    }

    return (
        <SnackbarContext.Provider
            value={{
                message,
                type,
                notify
            }}
        >
            {children}
        </SnackbarContext.Provider>
    )
}

export const useSnackbarContext = () => {
    const context = useContext(SnackbarContext)
    return context
}