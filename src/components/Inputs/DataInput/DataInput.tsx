import './DataInput.css'
import type { InputHTMLAttributes, ReactNode } from 'react'

interface DataInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
    error?: ReactNode
    fullWidth?: boolean
    label?: ReactNode
}

function DataInput({
    className = '',
    error,
    fullWidth = false,
    id,
    label,
    ...props
}: DataInputProps) {
    const inputId = id ?? (typeof label === 'string' ? `date-input-${label}` : undefined)
    const dataInputClassName = [
        'data-input',
        fullWidth ? 'data-input--full-width' : '',
        error ? 'data-input--error' : '',
        className,
    ]
        .filter(Boolean)
        .join(' ')

    return (
        <div className={dataInputClassName}>
            {label && (
                <label className="data-input__label" htmlFor={inputId}>
                    {label}
                </label>
            )}
            <input className="data-input__field" id={inputId} type="date" {...props} />
            {error && <span className="data-input__error">{error}</span>}
        </div>
    )
}

export default DataInput
