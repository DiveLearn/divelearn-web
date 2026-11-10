---
modulo: 1
nivel: basico
titulo: "Tu licencia de navegación: crea, blinda y vigila tu cuenta"
servicios: [AWS Account, AWS IAM, AWS Budgets, AWS Billing and Cost Management]
dominio_examen: "2 Seguridad y cumplimiento (usuario raíz, MFA) y 4 Facturación (Budgets)"
tiempo: "40 min"
costo: "0 USD"
olvidado_un_mes: "0 USD"
creditos: "AWS Budgets (+20 USD)"
verificado: "2026-11-10 contra la documentación de AWS; falta recorrer las pantallas con una cuenta nueva"
beta: true
---
**La misión:** terminar con una cuenta de AWS que tiene créditos, que nadie más puede abrir y que te avisa antes de que pase algo con la plata.

## Para qué te sirve
Todo el curso pasa aquí adentro. Y en el examen siempre hay preguntas de qué hacer con el usuario raíz, para qué sirve el MFA y qué herramienta te avisa cuando gastas de más. Las vas a contestar porque lo hiciste, no porque lo memorizaste.

## Antes de empezar
- Un correo personal que revises, una tarjeta de crédito o débito, tu celular y un gestor de contraseñas.
- Costo: 0 USD. Al final AWS te da 20 USD por el presupuesto.
- Si ya hiciste la guía pública "Crea tu cuenta de AWS" de divelearn.cloud, salta al paso 9.

## Paso a paso

**Abrir la cuenta**

1. **Ve a aws.amazon.com/free** y elige crear una cuenta gratis. Si te ofrece dos formas de registro, elige la avanzada (advanced): la otra no te deja escoger región.
2. **Correo del usuario raíz y nombre de la cuenta.** Verifica el correo con el código que te llega.
3. **Contraseña larga**, guardada en tu gestor. No la uses en ningún otro sitio.
4. **Plan Free.** Cero cobros mientras dure: 6 meses o hasta que se acaben los créditos.
   > Si se acaban los créditos, la cuenta se cierra sola y tienes 90 días para pasarla a Paid sin perder nada.
5. **Contacto: Personal**, con datos reales. Son los que AWS usa si algún día tienes que recuperar la cuenta.
6. **Tarjeta.** Es para verificar identidad. Puede aparecer una retención pequeña que luego se libera.
7. **Teléfono** por SMS o llamada. Si te pregunta por soporte, deja el Básico.
8. **Entra a console.aws.amazon.com** como usuario raíz.

**Blindarla**

9. **Región.** Arriba a la derecha, elige EE. UU. Este (Norte de Virginia), us-east-1. Los labs del curso están pensados ahí.
10. **MFA del raíz.** Menú de tu nombre → Credenciales de seguridad → Asignar dispositivo MFA. Mejor una llave de acceso (passkey); si no, una app de autenticación.
    > AWS te da 14 días desde el primer inicio de sesión para hacerlo. Hazlo ya.
11. **Mira la sección Claves de acceso del raíz y déjala vacía.** Nunca se crean llaves para el raíz.
12. **Tu usuario de todos los días.** Ve a IAM → Grupos de usuarios → Crear grupo `Administradores` con la política `AdministratorAccess`. Luego Usuarios → Crear usuario, con acceso a la consola, dentro de ese grupo.
13. **MFA para ese usuario también.** IAM → Usuarios → tu usuario → Credenciales de seguridad → Asignar MFA.
14. **Anota la URL de inicio de sesión de IAM** (está en el panel de IAM, termina en `signin.aws.amazon.com/console`). Cierra sesión y entra con tu usuario nuevo. Desde hoy, el raíz solo para emergencias.
    > No actives AWS Organizations ni IAM Identity Center todavía: unirte a Organizations pasa la cuenta a plan Paid.

**Vigilarla**

15. **Abre el recuadro Explora AWS** en la página de inicio de la consola. Ahí están las 5 actividades que dan créditos.
16. **Elige la de AWS Budgets.** Usa la plantilla simplificada "Presupuesto de costos mensual", monto 10 USD, tu correo.
17. **Revisa los créditos.** Billing and Cost Management → Créditos. Los 20 USD pueden tardar unos 10 minutos en aparecer.

## Comprueba que funcionó
- Entras con tu usuario IAM (no con el correo) y te pide MFA.
- En IAM, el panel no muestra alertas de seguridad para el raíz.
- En Créditos ves 120 USD (100 del registro + 20 del presupuesto).
- En Budgets aparece tu presupuesto de 10 USD.

## Reto extra (opcional)
Crea un segundo presupuesto con la opción personalizada, solo para Amazon EC2, de 3 USD. Es el servicio que más fácil se queda prendido.

## Limpieza
No hay nada que borrar. El presupuesto y el usuario IAM no cuestan y los vas a usar todo el curso.

## Así lo pregunta el examen

**1.** Una empresa acaba de crear su cuenta de AWS. ¿Cuál es la PRIMERA acción recomendada para el usuario raíz?
- A. Crear llaves de acceso para automatizar tareas.
- B. Activar MFA. ✅
- C. Borrar el usuario raíz.
- D. Compartir las credenciales con el equipo de TI.

*Por qué:* el raíz tiene acceso total, así que lo primero es protegerlo con un segundo factor. A es justo lo que no se hace, C no es posible y D rompe el principio de mínimo privilegio.

**2.** ¿Qué servicio te manda una alerta cuando tus costos superan un monto que tú defines?
- A. AWS Cost Explorer
- B. AWS Pricing Calculator
- C. AWS Budgets ✅
- D. AWS Trusted Advisor

*Por qué:* Budgets es el único que alerta contra un monto definido por ti. Cost Explorer analiza lo que ya gastaste, la calculadora estima antes de construir y Trusted Advisor da recomendaciones.
