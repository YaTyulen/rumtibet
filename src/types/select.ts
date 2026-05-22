import type { ReactNode } from "react"

export interface SelectOption {
    disabled?: boolean
    label: ReactNode
    value: string
}