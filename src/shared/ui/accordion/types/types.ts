export type AccordionState = 'default' | 'hover' | 'opened'

export interface AccordionProps {
  title: string
  content: string
  defaultOpened?: boolean
  onChange?: (opened: boolean) => void
  className?: string
}