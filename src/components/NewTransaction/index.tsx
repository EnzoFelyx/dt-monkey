import { useTransactionContext } from "@/context/transactions.context"
import { createTransaction } from "@/shared/interfaces/https/create-transaction"
import { TransactionForm } from "../TransactionForm"

const emptyTransaction: createTransaction = {
    description: "",
    value: 0,
    categoryId: 0,
    typeId: 0
}

export const NewTransaction = () => {

    const { createNewTransaction } = useTransactionContext()

    return (
        <TransactionForm
            title="Nova transação"
            submitLabel="Registrar"
            successMessage="Transação criada com sucesso"
            failureMessage="Falha ao criar transação"
            initialValues={emptyTransaction}
            onSubmit={createNewTransaction}
        />
    )
}
