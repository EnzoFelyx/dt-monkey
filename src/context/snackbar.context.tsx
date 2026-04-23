import { createContext, FC, PropsWithChildren, useContext, useState } from "react";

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

    const notify = ({message, messageType}: NotifyMessageParms) => {
        setMessage(message)
        setType(messageType)
        setTimeout(() => {
            setMessage(null)
            setType(null)
        }, 3000)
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