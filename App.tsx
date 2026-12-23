import { Snackbar } from '@/components/Snackbar';
import { AuthContextProvider } from '@/context/auth.context';
import { SnackbarContextProvider } from '@/context/snackbar.context';
import NavigationRoutes from '@/routes';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import './src/styles/global.css';

export default function App() {
  return (
    <GestureHandlerRootView className='flex-1'>
      <SafeAreaProvider>
        <SnackbarContextProvider>
          <AuthContextProvider>
            <NavigationRoutes />
            <Snackbar />
          </AuthContextProvider>
        </SnackbarContextProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}