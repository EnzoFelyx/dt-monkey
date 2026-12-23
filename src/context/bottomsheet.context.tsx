import { createContext, FC, PropsWithChildren, useCallback, useContext, useRef, useState } from "react";
import BottomSheet, { BottomSheetScrollView } from "@gorhom/bottom-sheet";
import { Keyboard, TouchableWithoutFeedback, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { colors } from "@/shared/colors";

interface BottomSheetContextType {
    openBottomSheet: (content: React.ReactNode, index: number) => void;
    closeBottomSheet: () => void;
}

export const BottomSheetContext = createContext({} as BottomSheetContextType)

export const BottomSheetProvider: FC<PropsWithChildren> = ({ children }) => {

    const { top } = useSafeAreaInsets()

    const [content, setContent] = useState<React.ReactNode | null>(null)

    const bottomSheetRef = useRef<BottomSheet>(null)
    const snapPoints = ["70%", "90%"]
    const [index, setIndex] = useState(-1)
    const [isOpen, setIsOpen] = useState(false)

    const openBottomSheet = useCallback((newContent: React.ReactNode, index: number) => {
        // O teclado da busca cobriria os botões do painel
        Keyboard.dismiss()
        setContent(newContent)
        setIndex(index)
        setIsOpen(true)
        requestAnimationFrame(() => {
            bottomSheetRef.current?.snapToIndex(index)
        })
    }, [])

    const closeBottomSheet = useCallback(() => {
        setContent(null)
        setIsOpen(false)
        setIndex(-1)
        bottomSheetRef.current?.close()
    }, [])

    const handleSheetChanges = useCallback((index: number) => {
        if (index === -1) {
            setIsOpen(false)
        }
    }, [])

    return (
        <BottomSheetContext.Provider value={{
            openBottomSheet,
            closeBottomSheet
        }}>
            {children}

            {
                isOpen && (
                    <TouchableWithoutFeedback onPress={closeBottomSheet} accessible={false}>
                        <View className="absolute inset-0 bottom-0 bg-black/70 z-1" />
                    </TouchableWithoutFeedback>
                )
            }

            <BottomSheet
                ref={bottomSheetRef}
                // Sem isto o painel vira um elemento só para o leitor de tela
                accessible={false}
                index={index}
                snapPoints={snapPoints}
                onClose={() => setContent(null)}
                style={{ zIndex: 2 }}
                enablePanDownToClose
                // Ao subir com o teclado, o painel para antes da barra de status
                topInset={top}
                // Quando o teclado fecha, o painel volta à altura de antes
                keyboardBlurBehavior="restore"
                onChange={handleSheetChanges}
                backgroundStyle={{
                    backgroundColor: colors["background-secondary"],
                    borderTopLeftRadius: 32,
                    borderTopRightRadius: 32,
                    elevation: 9,
                }}
            >
                <BottomSheetScrollView keyboardShouldPersistTaps="handled">
                    {content}
                </BottomSheetScrollView>
            </BottomSheet>
        </BottomSheetContext.Provider>
    )
}

export const useBottomSheetContext = () => {
    return useContext(BottomSheetContext)
}
