import { FormsLoginParams } from "@/screens/Login/LoginForm";
import { FormsRegisterParam } from "@/screens/Register/RegisterForm";
import { dtMoneyAPI } from "@/shared/api/dt-money";
import { IAuthenticateResponse } from "@/shared/interfaces/https/authenticate-response";

export const authenticate = async (userData: FormsLoginParams): Promise<IAuthenticateResponse> => {

    const { data } = await dtMoneyAPI.post<IAuthenticateResponse>("/auth/login", userData)

    return data

}

export const registerUser = async (userData: FormsRegisterParam): Promise<IAuthenticateResponse> => {
    const { data } = await dtMoneyAPI.post<IAuthenticateResponse>("/auth/register", userData)

    return data
}