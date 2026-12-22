import { Snackbar } from '@/components/Snackbar';
import { AuthContextProvider } from '@/context/auth.context';
import { SnackbarContextProvider } from '@/context/snackbar.context';
import NavigationRoutes from '@/routes';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import './src/styles/global.css';

export default function App() {
  return (
    <GestureHandlerRootView className='flex-1'>
      <SnackbarContextProvider>
        <AuthContextProvider>
          <NavigationRoutes />
          <Snackbar />
        </AuthContextProvider>
      </SnackbarContextProvider>
    </GestureHandlerRootView>
  );
}