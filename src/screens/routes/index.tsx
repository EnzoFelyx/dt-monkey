import { Login } from "@/screens/Login";
import { Register } from "@/screens/Register";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";

export type PublicStackParamsList = {
    Login: undefined;
    Register: undefined;
}

const NavigationRoutes = () => {

    const PublickStack = createStackNavigator<PublicStackParamsList>()

    return (
        <NavigationContainer>
            <PublickStack.Navigator
                screenOptions={{
                    headerShown: false
                }}
            >
                <PublickStack.Screen
                    name="Login"
                    component={Login}
                />
                <PublickStack.Screen
                    name="Register"
                    component={Register}
                />
            </PublickStack.Navigator>
        </NavigationContainer>
    )
}

export default NavigationRoutes