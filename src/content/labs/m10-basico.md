---
modulo: 10
nivel: basico
titulo: "¿Es AWS o soy yo? Health Dashboard y el centro de soporte"
servicios: [AWS Health Dashboard, AWS Support, AWS Support Center, AWS re:Post]
dominio_examen: "4 Facturación, precios y soporte (planes de soporte) y 3 Tecnología (AWS Health)"
tiempo: "35 min"
costo: "0 USD"
olvidado_un_mes: "0 USD"
creditos: ""
verificado: "2026-11-10 contra la documentación de AWS; falta recorrer las pantallas"
beta: true
---
**La misión:** saber en dos minutos si una falla es de AWS o tuya, y saber a quién pedirle ayuda y cuánto cuesta esa ayuda.

## Para qué te sirve
Cuando algo se cae, lo primero es descartar que sea AWS. Y cuando tienes una duda de la factura, puedes abrir un caso gratis. En el examen hay preguntas seguras de qué plan de soporte da qué cosa (tiempos de respuesta, TAM, acceso a Trusted Advisor) y de qué herramienta muestra eventos que afectan TU cuenta.

## Antes de empezar
- Tu cuenta, entrando con tu usuario IAM, en us-east-1.
- Costo: 0 USD. Tu cuenta tiene el plan de soporte Básico, que es gratis.
- Si tu usuario IAM no ve el Support Center, entra con el que tenga `AdministratorAccess`.

## Paso a paso

**AWS Health: ¿es AWS?**

1. **Abre AWS Health Dashboard.** Desde el ícono de campana arriba a la derecha → Panel de estado, o buscando "Health" en la barra.
2. **Recorre "Estado de la cuenta"** (Your account health). Mira las pestañas: problemas abiertos y recientes, cambios programados y otras notificaciones.
   > Aquí salen solo los eventos que tocan TUS recursos: un mantenimiento programado de tu instancia, un certificado por vencer, una versión que AWS va a retirar. Es lo personal.
3. **Abre el Registro de eventos.** Filtra por región us-east-1 y por los últimos 90 días. Si no hay nada, también es un dato: tu cuenta no tuvo eventos.
4. **Cambia a "Estado del servicio"** (Service health). Mira el estado de los servicios en todas las regiones.
   > Esto es público y es igual para todo el mundo. Si un servicio falla en una región, aparece aquí para todos.
5. **Anota la diferencia** en tus notas, con tus palabras: estado de la cuenta es lo mío, estado del servicio es lo de todos.

**Support Center: pedir ayuda**

6. **Abre Support Center.** Busca "Support" en la barra o entra por el ícono de signo de pregunta → Centro de soporte.
7. **Mira tu plan.** Debe decir Básico. Fíjate qué incluye: casos de cuenta y facturación, solicitudes de aumento de cuota, AWS Health, la documentación, re:Post y las comprobaciones básicas de Trusted Advisor.
8. **Crea un caso sin enviarlo.** Crear caso → Cuenta y facturación. Recorre los campos: servicio, categoría, gravedad, asunto, descripción, idioma de contacto y forma de contacto.
   > Con plan Básico no puedes crear casos técnicos, pero los de cuenta y facturación sí y son gratis. Si de verdad tienes una duda de tus créditos o tu factura, envíalo; si no, cancela al final.
9. **Abre la opción Técnico** solo para ver que no te deja. Esa es la frontera del plan Básico.
10. **Busca tu respuesta en re:Post.** Abre repost.aws y busca "Free plan credits". Es el foro oficial de preguntas de AWS, gratis para todos.

**Los planes de soporte (lo que pregunta el examen)**

11. **Llena esta tabla** con lo que encuentres en la página de planes de AWS Support:

| Plan | Casos técnicos | Respuesta más rápida | Trusted Advisor completo | TAM |
|---|---|---|---|---|
| Basic | | | | |
| Developer | | | | |
| Business | | | | |
| Enterprise On-Ramp | | | | |
| Enterprise | | | | |

   > Ojo con lo que cambió: AWS anunció que Developer, Business y Enterprise On-Ramp se retiran el 1 de enero de 2027. Los nuevos son Business Support+, Enterprise (más barato que antes) y Unified Operations. El CLF-C02 todavía pregunta por los planes viejos, así que estúdiate esos para el examen y los nuevos para el trabajo.

## Comprueba que funcionó
- Sabes explicar en una frase la diferencia entre estado de la cuenta y estado del servicio.
- Llegaste hasta la última pantalla de un caso de Cuenta y facturación (enviado o cancelado).
- Tu tabla dice qué plan es el más barato con casos técnicos, cuál da TAM y cuál responde en 15 minutos.

## Reto extra (opcional)
En EventBridge, mira qué tipo de regla usarías para que un evento de AWS Health te llegue por correo. No la crees, solo encuentra dónde se elige "AWS Health" como origen del evento.

## Limpieza
No hay nada que borrar. Si enviaste un caso, ciérralo cuando te respondan: Support Center → tu caso → Resolver caso.

## Así lo pregunta el examen

**1.** Un administrador quiere saber si un mantenimiento programado de AWS va a afectar a las instancias EC2 de SU cuenta. ¿Dónde debe mirar?
- A. En la página de precios de EC2.
- B. En AWS Health Dashboard, en el estado de la cuenta. ✅
- C. En AWS Cost Explorer.
- D. En AWS Pricing Calculator.

*Por qué:* AWS Health muestra eventos personalizados que afectan tus recursos, incluidos los mantenimientos programados. La página de precios, Cost Explorer y la calculadora hablan de plata, no de eventos.

**2.** Una empresa necesita un Technical Account Manager (TAM) designado y respuesta en 15 minutos cuando un sistema crítico del negocio se cae. ¿Qué plan de soporte debe contratar?
- A. Developer
- B. Business
- C. Enterprise On-Ramp
- D. Enterprise ✅

*Por qué:* Enterprise da TAM designado y 15 minutos para sistemas críticos del negocio caídos. Enterprise On-Ramp da acceso a un grupo de TAM y 30 minutos, Business responde en 1 hora para producción caída y no trae TAM, y Developer solo tiene horario laboral por correo.
