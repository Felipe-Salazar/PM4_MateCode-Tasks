import { Link, useNavigate } from "react-router-dom";
import { AuthForm } from "../components/AuthForm";
import { registrar } from "../services/authService";


export function RegisterPage() {
    const navigate = useNavigate();

    async function manejarLogin(email: string, password: string) {
        await registrar(email, password);
    }

    return (
        <main>
            <AuthForm titulo='Crear cuenta' textoBoton="Registrarme" onSubmit={manejarLogin} />
            <p>
                ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
            </p>
        </main>
    )
}