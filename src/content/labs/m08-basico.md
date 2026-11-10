---
modulo: 8
nivel: basico
titulo: "El faro: una alarma que te escribe al correo"
servicios: [Amazon CloudWatch, Amazon SNS, AWS Billing and Cost Management, AWS CloudShell]
dominio_examen: "3 Tecnología y servicios (monitoreo) y 4 Facturación (alertas de costo)"
tiempo: "30 min"
costo: "0 USD (dentro de lo gratis de CloudWatch y SNS)"
olvidado_un_mes: "0 USD"
creditos: ""
verificado: "2026-11-10 contra la documentación de AWS; falta recorrer las pantallas"
beta: true
---
**La misión:** armar una alarma de CloudWatch que te manda un correo cuando el gasto estimado de tu cuenta pasa de 5 USD, y hacerla sonar a propósito para ver que funciona.

## Para qué te sirve
Una alarma que nunca probaste es una alarma en la que no puedes confiar. Este es el patrón más usado en AWS para enterarte de algo: CloudWatch vigila un número y SNS te avisa. En el examen aparecen los dos juntos, y también la diferencia entre una alarma de facturación y un presupuesto de AWS Budgets.

## Antes de empezar
- Tu usuario admin, en **us-east-1**. Las métricas de facturación solo viven en esa región.
- Tu correo a mano para confirmar la suscripción.
- Costo: 0 USD. CloudWatch incluye 10 alarmas gratis al mes y SNS 1.000 envíos de correo gratis al mes.

## Paso a paso

**Prende las métricas de facturación**

1. **Billing and Cost Management → Preferencias de facturación.** En las preferencias de alertas, activa la que dice recibir alertas de facturación de CloudWatch. Guarda.
   > Las métricas pueden tardar unas horas en aparecer la primera vez. Si en el paso 6 no las ves, haz la parte de SNS hoy y vuelve mañana por la alarma.

**El mensajero: SNS**

2. **Abre Amazon SNS → Temas → Crear tema.** Tipo: Estándar. Nombre: `alertas-cuenta`.
3. **Crea una suscripción.** Dentro del tema → Crear suscripción → protocolo Correo electrónico → tu correo.
4. **Confirma en tu correo.** Te llega un mensaje de AWS Notifications con un enlace. Hasta que no lo abras, la suscripción queda pendiente y no recibes nada.
5. **Prueba el mensajero.** En el tema, publica un mensaje con asunto `Prueba` y cualquier texto. Te debe llegar al correo.

**El vigía: la alarma**

6. **CloudWatch → Alarmas → Crear alarma → Seleccionar métrica.** Entra a Facturación → Cargo total estimado → marca la de moneda USD.
7. **Condición:** estática, mayor que `5`.
8. **Acción:** cuando esté en estado de alarma, notificar al tema `alertas-cuenta`.
9. **Nombre:** `gasto-mayor-5usd`. Crea la alarma.
   > Al principio la vas a ver en "Datos insuficientes". Es normal: la métrica de facturación se actualiza unas pocas veces al día.

**Hazla sonar a propósito**

10. **Abre CloudShell** y fuerza el estado de alarma:
    ```bash
    aws cloudwatch set-alarm-state \
      --alarm-name gasto-mayor-5usd \
      --state-value ALARM \
      --state-reason "Prueba del lab del modulo 8"
    ```
11. **Revisa tu correo.** Te llega el aviso con el nombre de la alarma y el motivo que escribiste.
    > La alarma vuelve sola a su estado real en la siguiente evaluación. No le cambiaste nada a tu gasto.

## Comprueba que funcionó
- La suscripción del tema dice Confirmada.
- Recibiste dos correos: el de la publicación de prueba y el de la alarma.
- En el historial de la alarma ves el cambio a "En alarma" con tu motivo.

## Reto extra (opcional)
Crea una segunda alarma de facturación solo para un servicio: en la métrica, elige el cargo estimado por servicio y escoge Amazon EC2, con umbral de 2 USD. Piensa: ¿qué te avisaría antes, esta alarma o el presupuesto del módulo 1?

## Limpieza
Nada de esto cobra dentro de lo gratis, y te conviene dejarlo durante el curso. Si quieres borrarlo, el orden es:
1. CloudWatch → Alarmas: borra `gasto-mayor-5usd`.
2. SNS → Suscripciones: borra la de tu correo. Luego SNS → Temas: borra `alertas-cuenta`.

Para comprobar: CloudWatch → Alarmas está vacío (o solo con las que quieres dejar).

## Así lo pregunta el examen

**1.** Una empresa quiere recibir un correo cuando el uso de CPU de una instancia EC2 pase del 80 %. ¿Qué combinación de servicios debe usar?
- A. AWS CloudTrail y Amazon SES
- B. Amazon CloudWatch y Amazon SNS ✅
- C. AWS Config y Amazon SQS
- D. AWS Budgets y AWS Lambda

*Por qué:* CloudWatch mide la CPU y dispara la alarma, y SNS manda la notificación por correo. CloudTrail registra llamadas a la API, no métricas; Config revisa configuración; SQS es una cola, no notifica a personas; Budgets vigila costos, no CPU.

**2.** ¿Cuál es una diferencia entre una alarma de facturación de CloudWatch y un presupuesto de AWS Budgets?
- A. Solo la alarma de CloudWatch puede mandar correos.
- B. Budgets puede avisar con base en el gasto pronosticado; la alarma de facturación solo reacciona al gasto que ya ocurrió. ✅
- C. La alarma de facturación funciona en todas las regiones y Budgets solo en una.
- D. Budgets solo sirve para cuentas con plan de soporte Business.

*Por qué:* la alarma de facturación se dispara cuando el cargo estimado actual pasa el umbral, sin proyecciones. Budgets puede alertarte por el pronóstico del mes. Los dos mandan correos, las métricas de facturación viven solo en us-east-1 y Budgets no exige plan de soporte.
