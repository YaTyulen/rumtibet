import type { SelectOption } from '../../../types/select'
import './SelectInput.css'
import type { ReactNode, SelectHTMLAttributes } from 'react'

interface SelectInputProps extends SelectHTMLAttributes<HTMLSelectElement> {
    error?: ReactNode
    fullWidth?: boolean
    label?: ReactNode
    options: SelectOption[]
    placeholder?: string
    signature?: string
}

function SelectInput({
    className = '',
    error,
    fullWidth = false,
    id,
    label,
    options,
    placeholder,
    signature,
    ...props
}: SelectInputProps) {
    const inputId = id ?? (typeof label === 'string' ? `select-input-${label}` : undefined)
    const selectInputClassName = [
        'select-input',
        fullWidth ? 'select-input--full-width' : '',
        error ? 'select-input--error' : '',
        className,
    ]
        .filter(Boolean)
        .join(' ')

    return (
        <div className={selectInputClassName}>
            {label && (
                <label className="select-input__label" htmlFor={inputId}>
                    {label}
                </label>
            )}
            <div className="select-input__control">
                <select className="select-input__field" id={inputId} {...props}>
                    {placeholder && (
                        <option value="" disabled>
                            {placeholder}
                        </option>
                    )}
                    {options.map((option) => (
                        <option disabled={option.disabled} key={option.value} value={option.value}>
                            {option.label}
                        </option>
                    ))}
                </select>
            </div>
            {error && <span className="select-input__error">{error}</span>}
            {signature && <span className='select-input__signature'>{signature}</span>}
        </div>
    )
}

export default SelectInput
