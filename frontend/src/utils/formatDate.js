import { format } from 'date-fns'

export function formatFullDate(date) {
  return format(date, 'MMMM d, yyyy')
}
