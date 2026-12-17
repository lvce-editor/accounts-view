import { RendererWorker } from '@lvce-editor/rpc-registry'
import type { AccountsState } from '../AccountsState/AccountsState.ts'
import { loadContent } from '../LoadContent/LoadContent.ts'

export const handleClick = async (state: AccountsState, name: string): Promise<AccountsState> => {
  const { accounts } = state
  if (name === 'add-account') {
    await RendererWorker.invoke('Layout.signIn')
    return loadContent(state)
  }
  for (const [prefix, command] of [
    ['use-account:', 'Layout.useAccount'],
    ['sign-out:', 'Layout.removeAccount'],
  ] as const) {
    if (name.startsWith(prefix)) {
      const id = name.slice(prefix.length)
      const account = accounts.find((item) => item.id === id)
      if (!account || account.kind === 'integration') {
        return state
      }
      await RendererWorker.invoke(command, id)
      return loadContent(state)
    }
  }
  if (name.startsWith('disconnect:')) {
    const account = accounts.find((item) => item.id === name.slice('disconnect:'.length))
    if (account?.kind !== 'integration' || !account.connectionId) {
      return state
    }
    try {
      await RendererWorker.invoke('Layout.disconnectConnectedAccount', account.connectionId)
      // eslint-disable-next-line virtual-dom/no-stale-state-after-await -- handleClick runs through wrapSerialCommand and loadContent reloads the accounts, so no command state is lost
      return await loadContent({ ...state, errorMessage: '' })
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Unable to disconnect account.'
      // eslint-disable-next-line virtual-dom/no-stale-state-after-await -- handleClick runs through wrapSerialCommand, so no other command updates this view's state while the disconnect is pending
      return { ...state, errorMessage }
    }
  }
  return state
}
