---
modulo: 7
nivel: basico
titulo: "Tripulación con permisos justos: un usuario que solo puede mirar"
servicios: [AWS IAM]
dominio_examen: "2 Seguridad y cumplimiento (IAM, MFA, mínimo privilegio)"
tiempo: "35 min"
costo: "0 USD"
olvidado_un_mes: "0 USD"
creditos: ""
verificado: "2026-11-10 contra la documentación de AWS; falta recorrer las pantallas"
beta: true
---
**La misión:** darle acceso a tu cuenta a alguien que solo necesita mirar, comprobar que de verdad no puede tocar nada y revisar quién tiene qué con un informe de AWS.

## Para qué te sirve
En el módulo 1 te creaste un usuario administrador. Pero casi nadie en un equipo necesita ser admin: un auditor, un practicante o un cliente solo necesitan ver. Eso es el principio de mínimo privilegio, y el examen lo pregunta en todas sus formas.

## Antes de empezar
- Tu cuenta del módulo 1, entrando con tu usuario IAM administrador (no con el raíz).
- Una ventana de incógnito en tu navegador y la app de autenticación en tu celular.
- Costo: 0 USD. IAM no cobra.

## Paso a paso

**Pon reglas para las contraseñas**

1. **Abre IAM → Configuración de la cuenta.** Busca la política de contraseñas y edítala.
2. **Elige la opción personalizada.** Mínimo 14 caracteres, que exija mayúsculas, minúsculas, números y símbolos, y que no deje reutilizar las últimas 5.
   > Esta regla aplica a todos los usuarios IAM de la cuenta, no al raíz.

**Crea el grupo y el usuario**

3. **Crea un grupo `SoloLectura`.** IAM → Grupos de usuarios → Crear grupo. Busca la política administrada por AWS `ReadOnlyAccess` y adjúntala.
   > Existe otra parecida, `ViewOnlyAccess`, que es más estricta: deja ver la lista de recursos pero no leer su contenido (por ejemplo, no abre archivos de S3). Para un auditor de verdad, esa es mejor. Aquí usamos `ReadOnlyAccess` para que veas más cosas.
4. **Crea el usuario `auditora`.** Usuarios → Crear usuario, con acceso a la consola, contraseña autogenerada y marcando que la cambie en el próximo inicio de sesión. Agrégalo al grupo `SoloLectura`.
5. **Guarda la contraseña temporal** en tu gestor. Solo se muestra una vez.

**Prueba lo que puede y lo que no**

6. **Entra como `auditora` en la ventana de incógnito**, con la URL de inicio de sesión de IAM que anotaste en el módulo 1. Cambia la contraseña: la política del paso 2 ya aplica.
7. **Asígnale MFA desde su propia sesión.** Menú del usuario → Credenciales de seguridad → Asignar dispositivo MFA. Cierra sesión y vuelve a entrar para comprobar que lo pide.
8. **Mira cosas.** Abre EC2, S3 e IAM. Todo carga.
9. **Intenta cambiar algo.** En S3, crea un bucket con cualquier nombre.
   > Vas a ver un error de acceso denegado. Eso es lo que querías.
10. **Intenta otra más.** En IAM, intenta crear un usuario. También falla.
11. **Cierra la ventana de incógnito.** Sigue el resto con tu usuario admin.

**Revisa quién tiene qué**

12. **Descarga el informe de credenciales.** IAM → Informe de credenciales → Descargar. Es un CSV con todos los usuarios de la cuenta, incluido el raíz.
13. **Lee tres columnas:** `password_enabled`, `mfa_active` y `access_key_1_active`. Todo usuario con contraseña debería tener `mfa_active` en `true`, y nadie debería tener llaves de acceso que no usa.
   > AWS genera el informe como mucho cada 4 horas. Si acabas de crear el usuario y no aparece, vuelve más tarde.
14. **Mira el último acceso.** IAM → Usuarios → `auditora` → pestaña de último acceso. Ahí ves qué servicios usó de verdad. Es la herramienta para recortar permisos que nadie usa.

## Comprueba que funcionó
- `auditora` entra con MFA y ve EC2, S3 e IAM.
- Crear un bucket o un usuario le da acceso denegado.
- En tu CSV, `auditora` y tu usuario admin tienen `mfa_active` en `true`.

## Reto extra (opcional)
Repite la prueba cambiando el grupo a `ViewOnlyAccess`. Sube un archivo a un bucket con tu admin e intenta abrirlo como `auditora`. ¿Qué cambia?

## Limpieza
IAM no cobra, pero un usuario que nadie usa es una puerta abierta. Borra el usuario `auditora` (IAM borra también su MFA) y el grupo `SoloLectura`. Si hiciste el reto, borra el bucket. Deja la política de contraseñas.

Para comprobar: en IAM → Usuarios solo queda tu usuario admin. Lo que hizo `auditora` sigue guardado en CloudTrail 90 días; lo vas a buscar en el lab avanzado.

## Así lo pregunta el examen

**1.** Un auditor externo necesita revisar la configuración de los recursos de AWS durante una semana. ¿Qué es lo MÁS seguro?
- A. Compartirle el usuario raíz y cambiar la contraseña al terminar.
- B. Crearle un usuario IAM con permisos de solo lectura y MFA, y borrarlo al terminar. ✅
- C. Crearle un usuario IAM con `AdministratorAccess` para que no tenga bloqueos.
- D. Darle las llaves de acceso de tu usuario administrador.

*Por qué:* solo lectura cumple el mínimo privilegio, el MFA protege el acceso y borrarlo al final cierra la puerta. A y D comparten credenciales, que nunca se hace, y C le da mucho más de lo que necesita.

**2.** Según el modelo de responsabilidad compartida, ¿quién es responsable de activar el MFA de los usuarios IAM?
- A. AWS
- B. El cliente ✅
- C. AWS y el cliente por partes iguales
- D. El proveedor de la app de autenticación

*Por qué:* AWS te da IAM y la opción de MFA (seguridad DE la nube), pero configurar usuarios, permisos y MFA es tuyo (seguridad EN la nube). Ni AWS ni la app de autenticación lo hacen por ti.
