import { DismissKeyboard } from "@/components/DismissKeyboard"
import { View } from "react-native"
import { LoginForm } from "./LoginForm"
import { AuthHeader } from "@/components/AuthHeader"

export const Login = () => {

    return (
        <DismissKeyboard>
            <View className="flex-1 w-[82%] self-center">
                <AuthHeader />
                <LoginForm />
            </View>
        </DismissKeyboard>
    )
}