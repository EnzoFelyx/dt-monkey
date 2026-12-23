import { IAuthenticateResponse } from "@/shared/interfaces/https/authenticate-response"
import AsyncStorage from "@react-native-async-storage/async-storage"
import { render } from "@testing-library/react-native"
import App from "../../../App"

/** Abre o app inteiro, já logado quando recebe uma sessão */
export const renderApp = async (session?: IAuthenticateResponse) => {
    await AsyncStorage.clear()
    if (session) await AsyncStorage.setItem("dt-money-user", JSON.stringify(session))
    await render(<App />)
}
