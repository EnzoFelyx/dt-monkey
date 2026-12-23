import { Filters } from "@/shared/interfaces/https/get-transaction-resquet"

export interface FilterFieldProps {
    filters: Filters
    onChange: (changes: Partial<Filters>) => void
}
