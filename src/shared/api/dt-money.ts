import axios from "axios"
import { Platform } from "react-native"

const baseURL = Platform.select({
    ios: "http://localhost:3001",
    android: "http://192.168.0.236:3001"
})

export const dtMoneyAPI = axios.create({
    baseURL,  
})