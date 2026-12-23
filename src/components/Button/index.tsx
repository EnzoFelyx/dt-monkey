import { colors } from "@/shared/colors"
import { MaterialIcons } from "@expo/vector-icons"
import clsx from "clsx"
import { FC, PropsWithChildren } from "react"
import { Text, TouchableOpacity, TouchableOpacityProps } from "react-native"

type ButtonMode = "fill" | "outiline"

interface ButtonParams extends TouchableOpacityProps {
    mode?: ButtonMode
    iconName?: keyof typeof MaterialIcons.glyphMap
    widthFull?: boolean
}

export const Button: FC<PropsWithChildren<ButtonParams>> = ({
    children,
    mode = "fill",
    iconName,
    className,
    widthFull = true,
    ...rest
}) => {

    const isFill = mode === "fill"

    return (
        <TouchableOpacity
            className={clsx(className, widthFull && "w-full", "rounded-xl px-5 flex-row items-center h-button",
                iconName ? "justify-between" : "justify-center",
                {
                    "bg-accent-brand": isFill,
                    "bg-none border-[1px] border-accent-brand": !isFill
                }
            )}
            accessibilityRole="button"
            // Sem o rótulo, o leitor de tela também lê o ícone
            accessibilityLabel={typeof children === "string" ? children : undefined}
            {...rest}
        >
            <Text className={clsx("text-base",
                {
                    "text-white": isFill,
                    "text-accent-brand": !isFill
                }
            )}>
                {children}
            </Text>

            {iconName &&
                <MaterialIcons name={iconName} size={24} color={isFill ? colors.white : colors["accent-brand"]} />
            }
        </TouchableOpacity>
    )
}