import { useForm } from 'react-hook-form'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'

interface CreateUserInput {
    email: string
    username: string
}

export function CreateUser() {
    const navigate = useNavigate()
    const queryClient = useQueryClient()

    const { register, handleSubmit, formState: { errors } } = useForm<CreateUserInput>({
        defaultValues: { email: '', username: '' }
    })

    const mutation = useMutation({
        mutationFn: async (body: CreateUserInput) => {
            const res = await fetch('http://example.com/api/users', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(body),
            })
            if (!res.ok) throw new Error('Failed to create user')
            return res.json()
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['users'] })
            navigate('/users')
        }
    })

    return (
        <div>
            <h1>Créer un utilisateur</h1>
            <form onSubmit={handleSubmit((data) => mutation.mutate(data))}>
                <label>
                    Email :
                    <input
                        type="email"
                        placeholder="Email"
                        {...register('email', {
                            required: 'Email requis',
                            pattern: {
                                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                message: 'Email invalide',
                            }
                        })}
                    />
                    {errors.email && <span>{errors.email.message}</span>}
                </label>
                <label>
                    Username :
                    <input
                        type="text"
                        placeholder="Username"
                        {...register('username', { required: 'Username requis' })}
                    />
                    {errors.username && <span>{errors.username.message}</span>}
                </label>
                <button type="submit">Créer</button>
            </form>
        </div>
    )
}