import { dtMoneyAPI } from "@/shared/api/dt-money"
import { AxiosError, AxiosResponse, InternalAxiosRequestConfig } from "axios"

export interface FakeRequest {
    /** Endereço como sai do app, já com os parâmetros */
    url: URL
    body: unknown
    authorization?: string
}

type Handler = (request: FakeRequest) => unknown

/** Resposta de erro da API. Sem status, simula a queda da rede. */
export class FakeApiFailure {
    constructor(readonly status?: number, readonly message?: string) { }
}

/**
 * Troca só o transporte do axios: os interceptors, a serialização e os serviços
 * rodam de verdade. Cada rota responde com o retorno do handler, que pode ser uma promise.
 */
export const createFakeApi = () => {
    const handlers = new Map<string, Handler>()
    const requests: Record<string, FakeRequest[]> = {}

    dtMoneyAPI.defaults.adapter = async (config: InternalAxiosRequestConfig): Promise<AxiosResponse> => {
        const url = new URL(dtMoneyAPI.getUri(config))
        const route = `${config.method?.toUpperCase()} ${url.pathname}`
        const handler = handlers.get(route)
        if (!handler) throw new Error(`Rota sem resposta no teste: ${route}`)

        const request: FakeRequest = {
            url,
            body: config.data ? JSON.parse(config.data) : undefined,
            authorization: config.headers.get("Authorization")?.toString()
        }
        requests[route] = [...(requests[route] ?? []), request]

        const response = (status: number, data: unknown): AxiosResponse => (
            { status, data, statusText: "", headers: {}, config }
        )

        try {
            return response(200, await handler(request))
        } catch (error) {
            if (!(error instanceof FakeApiFailure)) throw error
            const failed = error.status ? response(error.status, { message: error.message }) : undefined
            throw new AxiosError(error.message, undefined, config, undefined, failed)
        }
    }

    return {
        on: (route: string, handler: Handler) => { handlers.set(route, handler) },
        requestsTo: (route: string) => requests[route] ?? []
    }
}

export type FakeApi = ReturnType<typeof createFakeApi>

/** Promise resolvida pelo teste, para controlar a ordem em que as respostas chegam */
export const createDeferred = <T>() => {
    let resolve!: (value: T) => void
    let reject!: (reason: unknown) => void
    const promise = new Promise<T>((onResolve, onReject) => {
        resolve = onResolve
        reject = onReject
    })
    return { promise, resolve, reject }
}
