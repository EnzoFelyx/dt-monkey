import { act, renderHook } from "@testing-library/react-native"
import { SnackbarContextProvider, useSnackbarContext } from "../snackbar.context"

jest.useFakeTimers()

const renderSnackbar = async () => {
    const { result } = await renderHook(useSnackbarContext, { wrapper: SnackbarContextProvider })
    return result
}

it("esconde o aviso depois de 3 segundos", async () => {
    const snackbar = await renderSnackbar()

    await act(() => snackbar.current.notify({ message: "Erro", messageType: "ERROR" }))
    expect(snackbar.current.message).toBe("Erro")

    await act(() => jest.advanceTimersByTime(3000))
    expect(snackbar.current.message).toBeNull()
})

it("mostra o segundo aviso pelo tempo inteiro, mesmo logo após o primeiro", async () => {
    const snackbar = await renderSnackbar()

    await act(() => snackbar.current.notify({ message: "Primeiro", messageType: "ERROR" }))
    await act(() => jest.advanceTimersByTime(2500))
    await act(() => snackbar.current.notify({ message: "Segundo", messageType: "ERROR" }))

    await act(() => jest.advanceTimersByTime(2900))
    expect(snackbar.current.message).toBe("Segundo")

    await act(() => jest.advanceTimersByTime(100))
    expect(snackbar.current.message).toBeNull()
})
