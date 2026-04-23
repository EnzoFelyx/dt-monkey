import { useAuthContext } from "@/context/auth.context"
import { Text, TouchableOpacity, View } from "react-native"

export const Home = () => {

    const { handleLogout } = useAuthContext()

    return (
        <View className="flex-1 justify-center items-center bg-white">
            <Text>Tela de home</Text>

            <TouchableOpacity onPress={handleLogout} className="mt-20">
                <Text>Sair</Text>
            </TouchableOpacity>
        </View>
    )
}