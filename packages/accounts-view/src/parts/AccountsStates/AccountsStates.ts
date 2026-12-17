import type { StateTuple } from '@lvce-editor/viewlet-registry'
import * as ViewletRegistry from '@lvce-editor/viewlet-registry'
import type { AccountsState } from '../AccountsState/AccountsState.ts'

export const { clear, createDirectEventCommandMap, dispose, get, getCommandIds, registerCommands, set, wrapSerialCommand } =
  ViewletRegistry.create<AccountsState>()

// Entries are removed on dispose, so a lookup made after an await can miss.
export const find = (uid: number): StateTuple<AccountsState> | undefined => get(uid)
