import { useState } from 'react';
import type { FormEvent } from 'react';
import { validarEmail, validarPassword } from '../utils/validators';
import { traducirErrorAuth } from '../utils/authErrors';


interface AuthFormProps {
    titulo: string;
    textoBoton: string;
    onSubmit: (email: string, password: string) => Promise<void>;
}


export function AuthForm({ titulo, textoBoton, onSubmit }: AuthFormProps) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState<string | null>(null);
    const [enviando, setEnviando] = useState(false);

    async function manejarEnvio(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();

        const problema = validarEmail(email) ?? validarPassword(password);
        if (problema) {
            setError(problema);
            return;
        }

        setError(null);
        setEnviando(true);
        try {
            await onSubmit(email.trim(), password);
        } catch (e) {
            setError(traducirErrorAuth(e));
            setEnviando(false);
        }
    }

    return (
        <form onSubmit={manejarEnvio} noValidate>
            <h1>{titulo}</h1>

            <label htmlFor='email'>Correo</label>
            <input
                id='email'
                type='email'
                autoComplete='email'
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <label htmlFor='password'>Contraseña</label>
            <input
                id='password'
                type='password'
                autoComplete='current-password'
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />

            {error && <p role='alert'>{error}</p>}

            <button type='submit' disabled={enviando}>
                {enviando ? 'Procesando...' : textoBoton}
            </button>
        </form>
    )
}