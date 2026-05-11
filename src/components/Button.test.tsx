import { test, expect, vi } from 'vitest'
import { Button } from './Button'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
test('affiche le text passe en props', () => {
    render(<Button>Click Me</Button>)
    const button = screen.getByRole('button', { name: 'Click Me'})
    expect(button).toBeInTheDocument()
})

test('Appeler onClick au click', async () => {
    
    const handleClick = vi.fn()
    
    render(<Button onClick={handleClick}>Click Me</Button>)
    const button = screen.getByRole('button', { name: 'Click Me'})

    const user = userEvent.setup()
    await user.click(button)

    expect(handleClick).toHaveBeenCalledTimes(1)
    expect(handleClick).not.toHaveBeenCalledWith()
})

test('est desactive quand disabled = true', () => {
    render(<Button disabled={true}>Click Me</Button>)
    const button = screen.getByRole('button', { name: 'Click Me'})
    expect(button).toBeDisabled()
})

test('button n\'est pas clickable si disabled = true', async () => {
    const handler = vi.fn()
    
    render(<Button disabled={true} onClick={handler}>Click Me</Button>)
    const button = screen.getByRole('button', { name: 'Click Me'})

    const user = userEvent.setup()
    await user.click(button)

    expect(button).toBeDisabled()
    expect(handler).not.toHaveBeenCalled()
})