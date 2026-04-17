import { colors } from "@/shared/colors"
import { MaterialIcons } from "@expo/vector-icons"
import React from "react"
import { Control, Controller, FieldValues, Path } from "react-hook-form"
import { Text, TextInput, TextInputProps, TouchableOpacity, View } from "react-native"

interface InputParams<T extends FieldValues> extends TextInputProps {
    control: Control<T>
    name: Path<T>
    label?: string
    leftIconName?: keyof typeof MaterialIcons.glyphMap
}

export const Input = <T extends FieldValues>({
    control,
    name,
    label,
    leftIconName,
    ...rest
}: InputParams<T>) => {

    return (
        <Controller
            control={control}
            name={name}
            render={({ field: { onChange, value } }) => {
                return (<View className="w-full">
                    {label && (
                        <Text className="text-white">
                            {label}
                        </Text>
                    )}
                    <TouchableOpacity className="flex-row items-center justify-between border-b-[1px] border-gray-600 px-3 py-2 h-16">
                        <TextInput
                            value={value}
                            onChangeText={onChange}
                            placeholderTextColor={colors.gray[700]}
                            {...rest}
                        />
                    </TouchableOpacity>
                </View>
                )
            }}
        />
    )
}