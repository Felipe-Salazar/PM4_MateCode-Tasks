import { FirebaseError } from 'firebase/app';

const mensajesError: Record<string, string> = {
    'auth/email-already-in-use': 'Este correo ya está registrado',
    'auth/invalid-email': 'Correo inválido o mal escrito',
    'auth/weak-password': 'La contraseña debe tener al menos 6 caracteres',
    'auth/invalid-credential': 'El correo o la contraseña son incorrectos',
    'auth/too-many-requests': 'Demasiados intentos fallidos, intente más tarde',
    'auth/network-request-failed': 'Error de red, verifique su conexión a internet',
};


export function traducirErrorAuth(error: unknown): string {
    if (error instanceof FirebaseError && error.code in mensajesError) {
        return mensajesError[error.code];
    }
    return 'Ocurrió un error desconocido, por favor intente nuevamente';
}