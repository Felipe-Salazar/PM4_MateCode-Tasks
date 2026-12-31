import { useAuth } from "../hooks/useAuth";
import { cerrarSesion } from "../services/authService";


export function TasksPage() {
    const { user } = useAuth();

    async function manejarLogout() {
        await cerrarSesion();
    }

    return (
        <main>
            <h1>Mis tareas</h1>
            <p>Sesión iniciada como {user?.email}</p>
            <button onClick={manejarLogout}>Cerrar sesión</button>
        </main>
    )
}