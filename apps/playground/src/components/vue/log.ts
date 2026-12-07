import { emit } from '../shared-log'
export const useLog = () => (message: string) => emit(message)
