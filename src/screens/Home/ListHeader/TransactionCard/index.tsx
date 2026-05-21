import { useTransactionContext } from "@/context/transactions.context"
import { moneyMap } from "@/shared/utils/moneyMap"
import { MaterialIcons } from "@expo/vector-icons"
import { format } from "date-fns"
import { ptBR } from "date-fns/locale"
import { FC } from "react"
import { Text, View } from "react-native"
import { CARD_DATA } from "./strategies/card-strategy"
import { ICONS } from "./strategies/icon-strategy"
import { TransactionCardProps } from "./types"

export const TransactionCard: FC<TransactionCardProps> = ({ type, amount }) => {

    const iconData = ICONS[type]
    const cardData = CARD_DATA[type]

    const { transactions, filters } = useTransactionContext()

    const lastTransaction = transactions.find(({ type: TransactionTypes }) => TransactionTypes.id === type)

    const renderDateInfo = () => {
        if (type === "total") {
            return <Text className="text-white text-base">
                {
                    filters.from && filters.to ? (
                        `${format(filters.from, "d MMMM", { locale: ptBR })} até ${format(filters.to, "d MMMM", { locale: ptBR })}`
                    ) : "Todo período"
                }
            </Text>
        } else {
            <Text className="text-gray-700">
                {lastTransaction?.createdAt ?
                    format(
                        lastTransaction?.createdAt, `'Última ${cardData.label.toLocaleLowerCase()} em' d 'de' MMMM`,
                        { locale: ptBR }
                    ) : "Nenhuma transação registrada"
                }
            </Text>
        }
    }

    return (
        <View className={`bg-${cardData.bgColor} min-w-[280] rounded-[6] px-8 py-6 justify-between mr-6`}>
            <View className="flex-row justify-between items-center">
                <Text className="text-white text-base">{cardData.label}</Text>
                <MaterialIcons name={iconData.name} size={26} color={iconData.color} />
            </View>
            <View>
                <Text className="text-gray-400 font-bold text-2xl">
                    R$ {moneyMap(amount)}
                </Text>
                {renderDateInfo()}
            </View>
        </View>
    )
}
