import { Link, useNavigate } from "react-router-dom";
import { AuthForm } from "../components/AuthForm";
import { iniciarSesion } from "../services/authService";


export function LoginPage() {
    const navigate = useNavigate();

    async function manejarLogin(email: string, password: string) {
        await iniciarSesion(email, password);
    }

    return (
        <main>
            <AuthForm titulo='Iniciar sesión' textoBoton="Entrar" onSubmit={manejarLogin} />
            <p>
                ¿No tienes cuenta? <Link to="/register">Regístrate</Link>
            </p>
        </main>
    )
}