import { Button } from "@/components/Button"
import { Input } from "@/components/Input"
import { useAuthContext } from "@/context/auth.context"
import { PublicStackParamsList } from "@/routes/PublicRoutes"
import { colors } from "@/shared/colors"
import { useErrorHandler } from "@/shared/hooks/useErrorHandler"
import { yupResolver } from '@hookform/resolvers/yup'
import { NavigationProp, useNavigation } from "@react-navigation/native"
import { useForm } from "react-hook-form"
import { ActivityIndicator, Text, View } from "react-native"
import { schema } from "./schema"

export interface FormsRegisterParam {
    email: string
    name: string
    password: string
    confirmPassword: string
}

export const RegisterForm = () => {

    const { handleError } = useErrorHandler()

    const {
        control,
        handleSubmit,
        formState: { isSubmitting }
    } = useForm<FormsRegisterParam>({
        defaultValues: {
            confirmPassword: "",
            password: "",
            email: "",
            name: ""
        },
        resolver: yupResolver(schema)
    })

    const navigation = useNavigation<NavigationProp<PublicStackParamsList>>()

    const { handleRegister } = useAuthContext()

    const onSubmit = async (userData: FormsRegisterParam) => {
        try {
            console.log(userData)
            await handleRegister(userData)
        } catch (error) {
            handleError(error, "Falha ao cadastrar.")
        }
    }

    return <>

        <Input
            control={control}
            name="name"
            leftIconName="person"
            label="Nome"
            placeholder="Seu nome"
        />

        <Input
            control={control}
            name="email"
            leftIconName="mail-outline"
            label="Email"
            placeholder="mail@example.com"
        />

        <Input
            control={control}
            name="password"
            leftIconName="lock-outline"
            label="Senha"
            placeholder="Sua senha"
            secureTextEntry
        />

        <Input
            control={control}
            name="confirmPassword"
            leftIconName="lock-outline"
            label="Senha"
            placeholder="Confirme sua senha"
            secureTextEntry
        />

        <View className="flex-1 justify-between mt-8 mb-6 min-h-[250px]">
            <Button
                onPress={handleSubmit(onSubmit)}
                iconName={isSubmitting ? undefined : "arrow-forward"}
                disabled={isSubmitting}
            >
                {isSubmitting ? <ActivityIndicator size={"small"} color={colors.white} /> : "Cadastrar"}
            </Button>

            <View>
                <Text className="mb-6 text-gray-300 text-base">
                    Já possui uma conta?
                </Text>
                <Button
                    iconName="arrow-forward"
                    mode="outiline"
                    onPress={() => navigation.navigate("Login")}
                >
                    Acessar
                </Button>
            </View>
        </View>
    </>
}