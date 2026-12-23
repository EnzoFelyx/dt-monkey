import { colors } from "@/shared/colors";
import { TransactionTypes } from "@/shared/enums/transaction-types";
import { Transaction } from "@/shared/interfaces/transaction-request";
import { MaterialIcons } from "@expo/vector-icons";
import clsx from "clsx";
import { format } from "date-fns";
import { FC } from "react";
import { Text, View } from "react-native";
import Swipeable from "react-native-gesture-handler/ReanimatedSwipeable";
import { RightAction } from "./RightAction";
import { LeftAction } from "./LeftAction";
import { moneyMap } from "@/shared/utils/moneyMap";

interface Params {
    transaction: Transaction
}

export const TransactionCard: FC<Params> = ({ transaction }) => {

    const isExpanse = transaction.type.id === TransactionTypes.EXPENSE

    return (
        <Swipeable
            containerStyle={{
                alignItems: "center",
                alignSelf: 'center',
                overflow: "visible",
                width: "90%",
                marginBottom: 16,
            }}
            renderRightActions={() => <RightAction transactionID={transaction.id} />}
            renderLeftActions={(_progress, _translation, { close }) => (
                <LeftAction transaction={transaction} closeActions={close} />
            )}
            overshootRight={false}
            overshootLeft={false}
        >
            <View className="min-h-[140] bg-background-tertiary rounded-[6] p-6">
                <Text className="text-white text-base">{transaction.description}</Text>
                <Text className={clsx("text-xl font-bold mt-2", isExpanse ? "text-accent-red" : "text-accent-brand-light")}>
                    {isExpanse && "-"}
                    R${" "}{moneyMap(transaction.value)}
                </Text>
                <View className="flex-row w-full justify-between items-center">
                    <View className="items-center flex-row mt-3">
                        <MaterialIcons
                            name="label-outline"
                            color={colors.gray[700]}
                            size={23}
                        />
                        <Text className="text-gray-700 text-base ml-2">{transaction.category.name}</Text>
                    </View>
                    <View className="items-center flex-row mt-3">
                        <MaterialIcons
                            name="calendar-month"
                            color={colors.gray[700]}
                            size={20}
                        />
                        <Text className="text-gray-700 text-base ml-2">{format(transaction.createdAt, "dd/MM/yyyy")}</Text>
                    </View>
                </View>
            </View>
        </Swipeable>
    )
}