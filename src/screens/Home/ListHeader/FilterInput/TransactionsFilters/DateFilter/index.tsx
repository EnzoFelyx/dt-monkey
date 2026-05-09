import { format } from "date-fns"
import { useState } from "react"
import { Text, TouchableOpacity, View } from "react-native"
import DateTimePicker from "react-native-modal-datetime-picker"

export const DateFilter = () => {

    const [showStartDate, setShowStartDate] = useState(false)
    const [showEndDate, setShowEndDate] = useState(false)

    const onStartCancel = () => {
        setShowStartDate(false)
    }
    const onStartConfirm = (selectedDate: Date) => {
        setShowStartDate(false)
    }
    const onEndCancel = () => {
        setShowEndDate(false)
    }
    const onEndConfirm = (selectedDate: Date) => {
        setShowEndDate(false)
    }


    return (
        <>
            <Text className="text-gray-700 text-lg mb-6">Data</Text>
            <View className="flex-row justify-between mb-6">
                <View className="w-[48%]">
                    <TouchableOpacity onPress={() => setShowStartDate(true)} className="rounded-md p-2 border-b border-gray-800">
                        <Text className="text-white text-lg">{format(new Date(), "dd/MM/yyyy")}</Text>
                    </TouchableOpacity>
                </View>
            </View>

            <View className="flex-row justify-between mb-6">
                <View className="w-[48%]">
                    <TouchableOpacity onPress={() => setShowEndDate(true)} className="rounded-md p-2 border-b border-gray-800">
                        <Text className="text-white text-lg">{format(new Date(), "dd/MM/yyyy")}</Text>
                    </TouchableOpacity>
                </View>

                <DateTimePicker
                    isVisible={showStartDate}
                    date={new Date()}
                    onCancel={onStartCancel}
                    onConfirm={onStartConfirm}
                    mode="date"
                    confirmTextIOS="Confirmar"
                    cancelTextIOS="Cancelar"
                    locale={"pt_BR"}
                />

                <DateTimePicker
                    isVisible={showEndDate}
                    date={new Date()}
                    onCancel={onEndCancel}
                    onConfirm={onEndConfirm}
                    mode="date"
                    confirmTextIOS="Confirmar"
                    cancelTextIOS="Cancelar"
                    locale={"pt_BR"}
                />
            </View>
        </>
    )
}