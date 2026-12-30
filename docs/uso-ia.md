# Uso de la IA en este proyecto

Usé Claude como tutor del proyecto, revisando y guiando en dudas y aspectos complejos. Como anteriormente se ha hecho se divide el proyecto en varios pasos, desde los principales de la rúbrica hasta los extra como finales:
la idea es entender cada paso, así que casi siempre trabajé con un ejemplo pequeño aparte, se aplicaba y si algún error aparecía me apoyaba para entender, solucionar o buscar una alternativa.

## La consigna

Le pedí que la ordenara contra la rúbrica para ver qué cosas pesaban más. Así desde el inicio se contaban los commits semánticos, el tipado y documentar el uso de la IA.
Decisión importante al ir realizando el proyecto: usar la carpeta `api/` en vez de `functions/`, porque Vercel solo detecta las funciones ahí.

## Meta 1 – Setup

Armé el proyecto con Vite, React y TypeScript, y la estructura por capas. Lo más útil fue una advertencia: el `.gitignore` que trae Vite no ignora `.env`. Lo corregí y comprobé con `git check-ignore`. También me salió un error por tener ya un servidor de Vite abierto; aprendí que era el mismo proyecto corriendo en otra terminal.

## Meta 2 – Firebase

Conecté Authentication y Firestore. Las credenciales van en variables de entorno con prefijo `VITE_`. La plantilla nueva de Vite no traía `vite-env.d.ts`, así que lo creé a mano para tipar las variables. Verifiqué que la consola no mostrara errores.

## Meta 3 – Autenticación

Hice el servicio de login/registro y una función que traduce los errores de Firebase a mensajes entendibles. Al revisar mi código, Claude encontró falla: faltaba un import lo cual me hizo entender la importancia de importar las características necesarias para cada hoja o función.
El `AuthProvider` con `onAuthStateChanged` se desglosó en pasos pequeños(el tablón de anuncios, quién lo llena y quién lo lee).

#### Promt: "Frente al estado de sesión al recargar la página, hay varios pasos que llegan a confundirme ya que relacionado con children y el status me pierdo, puedes desglosar este ejemplo con alguna analogía si es posible"

Después hice los formularios con validaciones y probé los casos a mano: campos vacíos, contraseña corta, correo repetido, contraseña incorrecta y que la sesión sobreviva a recargar la página.

## Puntos a destacar

- Pedir primero un ejemplo mínimo y aparte me ayuda más que recibir la solución directa.
- Cuando algo no se entiende, pedir que lo parta en pasos pequeños funciona.
- Revisar lo que la IA sugiere: los fallos que encontró en mi código y las verificaciones que hice yo (`git status`, la consola, Firebase) me dieron más confianza para detectar errores prematuros.
- Los errores y avisos raros (el del servidor repetido, el código del panel de Vite) los pregunté para entender en vez de ignorarlos o solo solucionarlos.

## Pendiente

- Meta 4: Rutas protegidas
- Meta 5: Modelo de datos y seguridad
- Meta 6: CRUD de tareas
- Meta 7: Email con AWS SES
- Meta 8: Testing
- Meta 9: Deploy en Vercel
