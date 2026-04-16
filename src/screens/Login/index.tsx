import { useNavigation } from "@react-navigation/native"
import { StackNavigationProp } from "@react-navigation/stack"
import { Text, TouchableOpacity, View } from "react-native"
import { PublicStackParamsList } from "../routes"

export const Login = () => {

    const navigation = useNavigation<StackNavigationProp<PublicStackParamsList>>()

    return (
        <View className="flex-1 justify-center items-center bg-white">
            <Text>Tela de login</Text>
            <TouchableOpacity
                className="bg-blue-600 p-2"
                onPress={() => navigation.navigate("Register")}
            >
                <Text>Registrar</Text>
            </TouchableOpacity>
        </View>
    )
}