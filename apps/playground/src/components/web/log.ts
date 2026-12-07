import { emit } from '../shared-log'
export const log = (root: Element, message: string) => emit(message, root)
