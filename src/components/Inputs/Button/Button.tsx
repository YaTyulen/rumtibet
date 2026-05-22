import './Button.css'
import type { ButtonHTMLAttributes, ReactNode } from 'react'

interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'content'> {
    children?: ReactNode
    content?: ReactNode
    icon?: ReactNode
    iconPosition?: 'left' | 'right'
    variant?: 'primary' | 'secondary' | 'ghost'
    size?: 'sm' | 'md' | 'lg'
    fullWidth?: boolean
}

function Button({
    children,
    className = '',
    content,
    fullWidth = false,
    icon,
    iconPosition = 'left',
    size = 'md',
    type = 'button',
    variant = 'primary',
    ...props
}: ButtonProps) {
    const buttonContent = children ?? content
    const buttonClassName = [
        'button',
        `button--${variant}`,
        `button--${size}`,
        icon && !buttonContent ? 'button--icon-only' : '',
        fullWidth ? 'button--full-width' : '',
        className,
    ]
        .filter(Boolean)
        .join(' ')

    return (
        <button className={buttonClassName} type={type} {...props}>
            {icon && iconPosition === 'left' && <span className="button__icon">{icon}</span>}
            {buttonContent && <span className="button__content">{buttonContent}</span>}
            {icon && iconPosition === 'right' && <span className="button__icon">{icon}</span>}
        </button>
    )
}

export default Button
