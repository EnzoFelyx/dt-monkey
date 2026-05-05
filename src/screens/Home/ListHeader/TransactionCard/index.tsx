import { useTransactionContext } from "@/context/transactions.context"
import { MaterialIcons } from "@expo/vector-icons"
import { format } from "date-fns"
import { ptBR } from "date-fns/locale"
import { FC } from "react"
import { Text, View } from "react-native"
import { CARD_DATA } from "./strategies/card-strategy"
import { ICONS } from "./strategies/icon-strategy"
import { TransactionCardProps } from "./types"
import { moneyMap } from "@/shared/utils/moneyMap"

export const TransactionCard: FC<TransactionCardProps> = ({ type, amount }) => {

    const iconData = ICONS[type]
    const cardData = CARD_DATA[type]

    const { transactions } = useTransactionContext()

    const lastTransaction = transactions.find(({ type: TransactionTypes }) => TransactionTypes.id === type)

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
                {
                    type !== 'total' && (
                        <Text className="text-gray-700">
                            {lastTransaction?.createdAt ?
                                format(
                                    lastTransaction?.createdAt, `'Última ${cardData.label.toLocaleLowerCase()} em' d 'de' MMMM`,
                                    { locale: ptBR }
                                ) : "Nenhuma transação registrada"
                            }
                        </Text>
                    )
                }
            </View>
        </View>
    )
}
