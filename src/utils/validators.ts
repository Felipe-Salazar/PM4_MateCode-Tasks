export function validarEmail(email: string): string | null {
    const valor = email.trim();
    if (!valor) return 'El correo es obligatorio';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor)) return 'Escribe un correo válido';
    return null;
}

export function validarPassword(password: string): string | null {
    if (!password) return 'La contraseña es obligatoria';
    if (password.length < 6) return 'La contraseña debe tener al menos 6 caracteres';
    return null;
}