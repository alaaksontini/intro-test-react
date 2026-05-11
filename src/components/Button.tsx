import type { ReactNode } from "react";

export interface ButtonProps {
    children: ReactNode,
    onClick?: () => void,
    disabled?: boolean
}

export function Button({children, onClick, disabled = false}: ButtonProps) {
    return (
        <button
            onClick={onClick}
            disabled={disabled}
        >
            {children}
        </button>
    )
}