import { useTransactionContext } from "@/context/transactions.context"
import clsx from "clsx"
import { useMemo, useState } from "react"
import { FlatList, Modal, Text, TouchableOpacity, TouchableWithoutFeedback, View } from "react-native"
import Checkbox from "expo-checkbox"

interface Props {
    selectedCategory: number
    onSelect: (categoryId: number) => void
}

export const SelectCategoryModal = ({ selectedCategory, onSelect }: Props) => {

    const [showModal, setShowModal] = useState(false)

    const { categories } = useTransactionContext()

    const selected = useMemo(() =>
        categories.find(({ id }) => id === selectedCategory),
        [selectedCategory, categories]
    )

    const handleModal = () => setShowModal((prevState) => !prevState)

    const handleSelete = (categoryId: number) => {
        onSelect(categoryId)
        setShowModal(false)
    }

    return (
        <>
            <TouchableOpacity
                className="h-[50] bg-background-primary my-2 rounded-[6] pl-4 justify-center"
                onPress={handleModal}
                accessibilityRole="button"
                accessibilityLabel="Categoria"
                accessibilityValue={{ text: selected?.name }}
            >
                <Text className={clsx("text-lg", selected ? "text-white" : "text-gray-700")}>
                    {selected?.name ?? "Categoria"}
                </Text>
            </TouchableOpacity>

            <Modal
                visible={showModal}
                transparent
                animationType="slide"
            >
                <TouchableWithoutFeedback onPress={handleModal} accessible={false}>
                    <View className="flex-1 justify-center items-center bg-black/50">
                        <View className="w-[90%] bg-background-secondary p-4 rounded-xl">
                            <Text className="text-white text-lg mb-4">
                                Selecione uma categoria
                            </Text>
                            <FlatList
                                data={categories}
                                keyExtractor={(item) => item.id.toString()}
                                renderItem={({ item }) => (
                                    <TouchableOpacity
                                        className="flex-row items-center bg-gray-800 rounded-lg mb-2 p-4"
                                        onPress={() => handleSelete(item.id)}
                                        accessibilityRole="button"
                                        accessibilityLabel={item.name}
                                        accessibilityState={{ selected: selected?.id === item.id }}
                                    >
                                        <Checkbox
                                            className="mr-2"
                                            value={selected?.id === item.id}
                                            onValueChange={() => handleSelete(item.id)}
                                        />
                                        <Text className="text-white text-lg">
                                            {item.name}
                                        </Text>
                                    </TouchableOpacity>
                                )}
                            />
                        </View>
                    </View>
                </TouchableWithoutFeedback>
            </Modal>

        </>
    )
}