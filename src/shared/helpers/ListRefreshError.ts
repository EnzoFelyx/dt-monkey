import { AppError } from "./AppError"

/** A transação já foi gravada na API; só a lista não pôde ser buscada de novo */
export class ListRefreshError extends AppError { }
