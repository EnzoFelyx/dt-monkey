import { colors } from "@/shared/colors"
import { MaterialIcons } from "@expo/vector-icons"
import clsx from 'clsx'
import React, { useRef, useState } from "react"
import { Control, Controller, FieldValues, Path } from "react-hook-form"
import { Text, TextInput, TextInputInstance, TextInputProps, TouchableOpacity, View } from "react-native"
import { ErrorMessage } from "../ErrorMessage"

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
    secureTextEntry,
    ...rest
}: InputParams<T>) => {

    const inputRef = useRef<TextInputInstance>(null)
    const [isFocused, setIsFocused] = useState(false)

    const [showPassword, setShowPassword] = useState(secureTextEntry)

    const checkFocus = () => {
        if (inputRef.current) {
            setIsFocused(inputRef.current.isFocused())
        }
    }

    return (
        <Controller
            control={control}
            name={name}
            render={({ field: { onChange, value }, fieldState: { error } }) => {
                return (<View className="w-full mt-4">
                    {label && (
                        <Text className={clsx("mb-2 mt-3 text-base", isFocused ? "text-accent-brand" : "text-gray-600")}>
                            {label}
                        </Text>
                    )}
                    <View className="flex-row items-center justify-between border-b-[1px] border-gray-600 px-3 py-2 h-16">
                        {
                            leftIconName && (
                                <MaterialIcons
                                    name={leftIconName}
                                    color={isFocused ? colors["accent-brand"] : colors.gray[600]}
                                    size={24}
                                    className="mr-2"
                                />
                            )
                        }
                        <TextInput
                            value={value}
                            onChangeText={onChange}
                            placeholderTextColor={colors.gray[700]}
                            className="flex-1 text-base text-gray-500"
                            onFocus={checkFocus}
                            onEndEditing={checkFocus}
                            secureTextEntry={showPassword}
                            autoCapitalize="none"
                            ref={inputRef}
                            accessibilityLabel={label}
                            {...rest}
                        />

                        {secureTextEntry && (
                            <TouchableOpacity
                                className="p-1"
                                onPress={() => setShowPassword((value) => !value)}
                                accessibilityRole="button"
                                accessibilityLabel={showPassword ? "Mostrar senha" : "Ocultar senha"}
                            >
                                <MaterialIcons
                                    name={showPassword ? "visibility" : "visibility-off"}
                                    color={colors.gray[600]}
                                    size={24}
                                />
                            </TouchableOpacity>
                        )}
                    </View>
                    {error &&
                        <ErrorMessage>{error.message}</ErrorMessage>
                    }
                </View >
                )
            }}
        />
    )
}