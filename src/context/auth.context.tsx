import { FormsLoginParams } from "@/screens/Login/LoginForm"
import { FormsRegisterParam } from "@/screens/Register/RegisterForm"
import { createContext, FC, PropsWithChildren, useContext, useState } from "react"

type AuthContextType = {
    user: null
    token: string | null
    handleAuthenticate: (params: FormsLoginParams) => Promise<void>
    handleRegister: (params: FormsRegisterParam) => Promise<void>
    handleLogout: () => void
}

export const AuthContext = createContext<AuthContextType>({} as AuthContextType)

export const AuthContextProvider: FC<PropsWithChildren> = ({ children }) => {

    const [user, setUser] = useState(null)
    const [token, setToken] = useState(null)

    const handleAuthenticate = async ({ email, password }: FormsLoginParams) => {

    }

    const handleRegister = async (formData: FormsRegisterParam) => {

    }

    const handleLogout = () => {

    }

    return (
        <AuthContext.Provider value={{
            user,
            token,
            handleAuthenticate,
            handleRegister,
            handleLogout
        }}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuthContext = () => {
    const context = useContext(AuthContext)
    return context
}