import { NavigationContainer } from "@react-navigation/native";
import { useCallback, useState } from "react";
import { PublicRoutes } from "./PublicRoutes";
import { PrivateRoutes } from "./PrivateRoutes";
import { SystemBars } from "react-native-edge-to-edge"

const NavigationRoutes = () => {

    const [user, setUser] = useState(undefined)

    const Routes = useCallback(() => {
        if (!user) {
            return <PublicRoutes />
        }
        else {
            <PrivateRoutes />
        }
    }, [user])

    return (
        <NavigationContainer>
            <SystemBars style={"light"}/>
            <Routes />
        </NavigationContainer>
    )
}

export default NavigationRoutes