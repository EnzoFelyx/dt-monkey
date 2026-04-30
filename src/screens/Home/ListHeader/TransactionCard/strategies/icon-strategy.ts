import { colors } from "@/shared/colors";
import { IconsData, TransactionCardVariant } from "../types";
import { TransactionTypes } from "@/shared/enums/transaction-types";

export const ICONS: Record<TransactionCardVariant, IconsData> = {
    [TransactionTypes.REVENUE]: {
        name: "arrow-circle-up",
        color: colors["accent-brand-light"]
    },
    [TransactionTypes.EXPENSE]: {
        name: "arrow-circle-down",
        color: colors["accent-red"]
    },
    total: {
        name: "attach-money",
        color: colors.white
    }
}