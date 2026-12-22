import { BottomSheetProvider } from "@/context/bottomsheet.context"
import { TransactionContextProvide } from "@/context/transactions.context"
import { Home } from "@/screens/Home"
import { createStackNavigator } from "@react-navigation/stack"

export type PrivateStackParamsList = {
    Home: undefined
}

export const PrivateRoutes = () => {

    const PrivateStack = createStackNavigator<PrivateStackParamsList>()

    // Os providers ficam aqui para os dados sumirem da memória quando o usuário sai
    return (
        <TransactionContextProvide>
            <BottomSheetProvider>
                <PrivateStack.Navigator
                    // Com as telas nativas ativas, o react-native-screens ignora o StatusBar do app
                    detachInactiveScreens={false}
                    screenOptions={{
                        headerShown: false
                    }}
                >
                    <PrivateStack.Screen
                        name="Home"
                        component={Home}
                    />
                </PrivateStack.Navigator>
            </BottomSheetProvider>
        </TransactionContextProvide>
    )
}