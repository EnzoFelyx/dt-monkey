import { Snackbar } from '@/components/Snackbar';
import { AuthContextProvider } from '@/context/auth.context';
import { BottomSheetProvider } from '@/context/bottomsheet.context';
import { SnackbarContextProvider } from '@/context/snackbar.context';
import { TransactionContextProvide } from '@/context/transactions.context';
import NavigationRoutes from '@/routes';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import './src/styles/global.css';

export default function App() {
  return (
    <GestureHandlerRootView className='flex-1'>
      <SnackbarContextProvider>
        <AuthContextProvider>
          <TransactionContextProvide>
            <BottomSheetProvider>
              <NavigationRoutes />
              <Snackbar />
            </BottomSheetProvider>
          </TransactionContextProvide>
        </AuthContextProvider>
      </SnackbarContextProvider>
    </GestureHandlerRootView>
  );
}