import { useForm } from "react-hook-form";

export interface Input {
    email: string,
    password: string,
}

export function LoginForm({ onSubmit }) {

    const { register, handleSubmit, formState: { errors } } = useForm<Input>({
        defaultValues: {
            email: '',
            password: '',
        },
    });

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <label>
                Email:
                <input {...register('email', {
                    required: 'Email is required',
                    pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: 'Invalid email address',
                    },
                })} type="email" />
                {errors.email && <span>{errors.email.message}</span>}
            </label>
            <label>
                Mot de passe:
                <input {...register('password', {
                    required: 'Password is required',
                    minLength: {
                        value: 6,
                        message: 'Password must be at least 6 characters',
                    },
                })} type="password" />
                {errors.password && <span>{errors.password.message}</span>}
            </label>
            <button type="submit">Connexion</button>
        </form>
    )
}