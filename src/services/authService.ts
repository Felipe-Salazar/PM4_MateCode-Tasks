import { 
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signOut,
} from 'firebase/auth';
import { auth } from './firebase';


export async function registrar(email: string, password: string) {
    const credencial = await createUserWithEmailAndPassword(auth, email, password);
    return credencial.user;
}

export async function iniciarSesion(email: string, password: string) {
    const credencial = await signInWithEmailAndPassword(auth, email, password);
    return credencial.user;
}

export async function cerrarSesion() {
    await signOut(auth);
}