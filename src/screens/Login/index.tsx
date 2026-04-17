import { DismissKeyboard } from "@/components/DismissKeyboard"
import { View } from "react-native"
import { LoginForm } from "./LoginForm"

export const Login = () => {

    return (
        <DismissKeyboard>
            <View className="flex-1 w-[82%] self-center">
                <LoginForm />
            </View>
        </DismissKeyboard>
    )
}