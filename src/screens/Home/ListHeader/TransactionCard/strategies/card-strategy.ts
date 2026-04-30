import { TransactionTypes } from "@/shared/enums/transaction-types";
import { CardData, TransactionCardVariant } from "../types";

export const CARD_DATA: Record<TransactionCardVariant, CardData> = {
    [TransactionTypes.EXPENSE]: {
        label: "Saída",
        bgColor: "background-tertiary"
    },
    [TransactionTypes.REVENUE]: {
        label: "Entrada",
        bgColor: "background-tertiary"
    },
    total: {
        label: "Total",
        bgColor: "accent-brand-background-primary"
    }
}