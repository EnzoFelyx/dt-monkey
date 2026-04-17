import { Input } from "@/components/Input"
import { useForm } from "react-hook-form"
import { Text } from "react-native"

export interface FormsLoginParams {
    email: string
    password: string
}

export const LoginForm = () => {

    const {
        control,
        handleSubmit,
        formState: { isSubmitting },
    } = useForm<FormsLoginParams>()

    return (
        <>
            <Input 
                control={control}
                name="email"
                label="Email"
                placeholder="mail@exemplo.com"
                leftIconName="mail-outline"
            />

            <Input 
                control={control}
                name="password"
                label="Senha"
                placeholder="Sua senha"
                leftIconName="lock-outline"
                secureTextEntry
            />
        </>
    )
}