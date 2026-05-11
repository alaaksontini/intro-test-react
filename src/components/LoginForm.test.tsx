import { test, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { LoginForm } from './LoginForm'


test('sumet le formulaire avec les valeur', async () => {
    const submitHandler = vi.fn()
    render(<LoginForm onSubmit={submitHandler} />)

    const user = userEvent.setup()

    const emailInput = screen.getByLabelText('Email:')
    await user.type(emailInput, 'test@example.com')
    const passwordINput = screen.getByLabelText('Mot de passe:')
    await user.type(passwordINput, 'secret123')

    await user.click(screen.getByRole('button', {name: 'Connexion'}))

    expect(submitHandler).toHaveBeenCalledWith({
        email: 'test@example.com',
        password: 'secret123'
    })
})

test('Valide champs email requis', async () => {
    const submitHandler = vi.fn()
    render(<LoginForm onSubmit={submitHandler} />)

    const user = userEvent.setup()

    const passwordINput = screen.getByLabelText('Mot de passe:')
    await user.type(passwordINput, 'secret123')

    await user.click(screen.getByRole('button', {name: 'Connexion'}))

    expect(await screen.findByText('Email is required')).toBeInTheDocument()
})

test('Valide champs password au moin 6 caractères', async () => {
    const submitHandler = vi.fn()
    render(<LoginForm onSubmit={submitHandler} />)

    const user = userEvent.setup()


    const emailInput = screen.getByLabelText('Email:')
    await user.type(emailInput, 'test@example.com')

    const passwordINput = screen.getByLabelText('Mot de passe:')
    await user.type(passwordINput, 'sec')

    await user.click(screen.getByRole('button', {name: 'Connexion'}))

    expect(await screen.findByText('Password must be at least 6 characters')).toBeInTheDocument()
})