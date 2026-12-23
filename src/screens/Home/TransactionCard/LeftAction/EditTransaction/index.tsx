import { TransactionForm } from "@/components/TransactionForm"
import { useTransactionContext } from "@/context/transactions.context"
import { Transaction } from "@/shared/interfaces/transaction-request"
import { FC } from "react"

interface Props {
    transaction: Transaction
}

export const EditTransaction: FC<Props> = ({ transaction: { id, description, value, categoryId, typeId } }) => {

    const { updateTransaction } = useTransactionContext()

    return (
        <TransactionForm
            title="Editar transação"
            submitLabel="Atualizar"
            successMessage="Transação atualizada com sucesso"
            failureMessage="Falha ao atualizar transação"
            initialValues={{ description, value, categoryId, typeId }}
            onSubmit={values => updateTransaction({ id, ...values })}
        />
    )
}
