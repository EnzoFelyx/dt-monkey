import clsx from "clsx"
import { endOfDay, format, isValid, startOfDay } from "date-fns"
import { ptBR } from "date-fns/locale"
import { FC, useState } from "react"
import { Text, TouchableOpacity, View } from "react-native"
import DateTimePicker from "react-native-modal-datetime-picker"
import { FilterFieldProps } from "../types"

export const DateFilter: FC<FilterFieldProps> = ({ filters, onChange }) => {

    const [showStartDate, setShowStartDate] = useState(false)
    const [showEndDate, setShowEndDate] = useState(false)

    const onStartCancel = () => {
        setShowStartDate(false)
    }

    const onStartConfirm = (selectedDate: Date) => {
        setShowStartDate(false)
        onChange({ from: startOfDay(selectedDate) })
    }

    const onEndCancel = () => {
        setShowEndDate(false)
    }

    const onEndConfirm = (selectedDate: Date) => {
        setShowEndDate(false)
        onChange({ to: endOfDay(selectedDate) })
    }

    const formatDate = (date?: Date) => {
        if (!date || !isValid) {
            return undefined
        }
        return format(date, "dd/MM/yyyy", {
            locale: ptBR
        })
    }


    return (
        <>
              <Text className="text-base font-medium mb-5 text-gray-600">Data</Text>
            <View className="flex-row justify-between mb-6">
                <View className="w-[48%]">
                    <TouchableOpacity
                        onPress={() => setShowStartDate(true)}
                        className="rounded-md p-2 border-b border-gray-800"
                        accessibilityRole="button"
                        accessibilityLabel="De"
                        accessibilityValue={{ text: formatDate(filters.from) }}
                    >
                        <Text className={clsx("text-lg", filters.from ? "text-white" : "text-gray-700")}>
                            {formatDate(filters.from) || "De"}
                        </Text>
                    </TouchableOpacity>
                </View>

                <View className="w-[48%]">
                    <TouchableOpacity
                        onPress={() => setShowEndDate(true)}
                        className="rounded-md p-2 border-b border-gray-800"
                        accessibilityRole="button"
                        accessibilityLabel="Para"
                        accessibilityValue={{ text: formatDate(filters.to) }}
                    >
                        <Text className={clsx("text-lg", filters.to ? "text-white" : "text-gray-700")}>
                            {formatDate(filters.to) || "Para"}
                        </Text>
                    </TouchableOpacity>
                </View>

                <DateTimePicker
                    isVisible={showStartDate}
                    date={filters.from}
                    onCancel={onStartCancel}
                    onConfirm={onStartConfirm}
                    mode="date"
                    confirmTextIOS="Confirmar"
                    cancelTextIOS="Cancelar"
                    locale={"pt_BR"}
                />

                <DateTimePicker
                    isVisible={showEndDate}
                    date={filters.to}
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