import { TransactionTypes } from "@/shared/enums/transaction-types"
import { MaterialIcons } from "@expo/vector-icons"

export type TransactionCardVariant = TransactionTypes | "total"

export interface TransactionCardProps {
    type: TransactionCardVariant
    amount: number
}

export interface IconsData {
    name: keyof typeof MaterialIcons.glyphMap
    color: string
}

export interface CardData {
    label: string
    bgColor: string
}
