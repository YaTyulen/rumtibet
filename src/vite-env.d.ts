/// <reference types="vite/client" />

declare module '*.svg?react' {
    import type { ComponentType, SVGProps } from 'react'

    interface SvgProps extends SVGProps<SVGSVGElement> {
        title?: string
        titleId?: string
    }

    const ReactComponent: ComponentType<SvgProps>
    export default ReactComponent
}
