import { Button } from "@/components/Button"
import { Input } from "@/components/Input"
import { PublicStackParamsList } from "@/routes/PublicRoutes"
import { yupResolver } from '@hookform/resolvers/yup'
import { NavigationProp, useNavigation } from "@react-navigation/native"
import { useForm } from "react-hook-form"
import { Alert, Text, View } from "react-native"
import { schema } from "./schema"
import { useAuthContext } from "@/context/auth.context"
import { AxiosError } from "axios"
import { AppError } from "@/shared/helpers/AppError"
import { useSnackbarContext } from "@/context/snackbar.context"

export interface FormsLoginParams {
    email: string
    password: string
}

export const LoginForm = () => {

    const navigation = useNavigation<NavigationProp<PublicStackParamsList>>()

    const { handleAuthenticate } = useAuthContext()

    const { notify } = useSnackbarContext()

    const {
        control,
        handleSubmit,
        formState: { isSubmitting },
    } = useForm<FormsLoginParams>({
        defaultValues: {
            email: "",
            password: ""
        },
        resolver: yupResolver(schema),
    })

    const onSubmit = async (userData: FormsLoginParams) => {
        try {
            await handleAuthenticate(userData)
        } catch (error) {
          if(error instanceof AppError) {
            notify({
                message: error.message,
                messageType: "ERROR"
            })
          }
          else{
            Alert.alert("Não caiu no app error")
          }
        }
    }


    return (
        <>
            <Input
                control={control}
                name="email"
                label="Email"
                placeholder="mail@example.com"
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

            <View className="flex-1 justify-between mt-8 mb-6 min-h-[250px]">
                <Button onPress={handleSubmit(onSubmit)}
                    iconName="arrow-forward"
                >
                    Login
                </Button>

                <View>
                    <Text className="mb-6 text-gray-300 text-base">
                        Ainda não possui uma conta?
                    </Text>
                    <Button
                        iconName="arrow-forward"
                        mode="outiline"
                        onPress={() => navigation.navigate("Register")}
                    >
                        Cadastrar
                    </Button>
                </View>
            </View>
        </>
    )
}