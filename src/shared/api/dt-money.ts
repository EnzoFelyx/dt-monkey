import axios from "axios"
import { Platform } from "react-native"
import { AppError } from "../helpers/AppError"
import { addTokenToRequest } from "../helpers/axios.helper"

const localURL = Platform.select({
    // No emulador do Android, 10.0.2.2 é a máquina que roda o emulador
    android: "http://10.0.2.2:3001",
    default: "http://localhost:3001"
})

const baseURL = process.env.EXPO_PUBLIC_API_URL || localURL

export const dtMoneyAPI = axios.create({
    baseURL,
})

addTokenToRequest(dtMoneyAPI)

dtMoneyAPI.interceptors.response.use((config) => config, (error) => {
    if(error.response && error.response.data){
        return Promise.reject(new AppError(error.response.data.message))
    }
    else{
        return Promise.reject(new AppError("Falha na requisição"))
    }
})