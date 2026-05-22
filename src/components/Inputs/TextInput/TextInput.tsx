import './TextInput.css'
import type { InputHTMLAttributes, ReactNode } from 'react'

interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
    error?: ReactNode
    fullWidth?: boolean
    label?: ReactNode
}

function TextInput({
    className = '',
    error,
    fullWidth = false,
    id,
    label,
    type = 'text',
    ...props
}: TextInputProps) {
    const inputId = id ?? (typeof label === 'string' ? `text-input-${label}` : undefined)
    const textInputClassName = [
        'text-input',
        fullWidth ? 'text-input--full-width' : '',
        error ? 'text-input--error' : '',
        className,
    ]
        .filter(Boolean)
        .join(' ')

    return (
        <div className={textInputClassName}>
            {label && (
                <label className="text-input__label" htmlFor={inputId}>
                    {label}
                </label>
            )}
            <input className="text-input__field" id={inputId} type={type} {...props} />
            {error && <span className="text-input__error">{error}</span>}
        </div>
    )
}

export default TextInput
