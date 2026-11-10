---
modulo: 9
nivel: avanzado
titulo: "Un presupuesto que actúa: alertas por pronóstico y freno automático"
servicios: [AWS Budgets, AWS IAM, AWS Billing and Cost Management]
dominio_examen: "4 Facturación, precios y soporte (Budgets, acciones de presupuesto) y 2 Seguridad (políticas IAM)"
tiempo: "50 min"
costo: "0 USD (los presupuestos sin acciones son gratis y los 2 primeros con acciones también)"
olvidado_un_mes: "0 USD si es tu primer o segundo presupuesto con acciones; si no, 0,10 USD por día (unos 3 USD al mes)"
creditos: ""
verificado: "2026-11-10 contra la documentación de AWS; falta recorrer las pantallas"
beta: true
---
**La misión:** tener dos presupuestos que no solo avisan: uno vigila EC2 y te escribe ANTES de pasarte, y el otro, si el proyecto se dispara, bloquea crear servidores nuevos.

## Para qué te sirve
El presupuesto del módulo 1 te avisa cuando ya gastaste. Eso a veces es tarde. Aquí aprendes a mirar el pronóstico, a separar el gasto por servicio y por etiqueta, y a que AWS frene solo. En el examen, Budgets es la respuesta cada vez que la pregunta dice "alertar" o "evitar pasarse de un monto".

## Antes de empezar
- Tu cuenta, entrando con tu usuario IAM (con permisos de administrador), en us-east-1.
- Haber hecho el lab básico de este módulo: la etiqueta `proyecto` debe estar activa como etiqueta de asignación de costos.
- Costo: 0 USD. Budgets sin acciones es gratis, y los 2 primeros presupuestos con acciones de cada mes también. Después, cada uno con acciones cuesta 0,10 USD por día.

## Paso a paso

**Presupuesto 1: EC2 con alerta por pronóstico**

1. **Abre Budgets.** Billing and Cost Management → Presupuestos → Crear presupuesto. Esta vez elige Personalizar (avanzado) y tipo Presupuesto de costos.
2. **Dale nombre y monto.** `ec2-mensual`, periodo mensual, recurrente, monto fijo de 3 USD.
3. **Filtra por servicio.** En Ámbito del presupuesto, elige filtrar costos específicos de AWS → Servicio → Amazon EC2 (Elastic Compute Cloud - Compute).
   > Así el presupuesto solo mira EC2. Lo demás (S3, Lambda) no lo mueve.
4. **Primer umbral: real al 80 %.** Agrega una alerta con umbral 80 % del presupuesto, tipo Real, a tu correo.
5. **Segundo umbral: pronosticado al 100 %.** Agrega otra con umbral 100 %, tipo Pronosticado, a tu correo.
   > Esta es la clave del lab. AWS proyecta el fin de mes con lo que llevas y te avisa si vas camino a pasarte, aunque hoy no te hayas pasado. Necesita unos días de datos de uso para empezar a pronosticar.
6. **Crea el presupuesto** sin acciones.

**Preparar el freno**

7. **Crea la política que va a frenar.** IAM → Políticas → Crear política → JSON:
   ```json
   {
     "Version": "2012-10-17",
     "Statement": [{
       "Effect": "Deny",
       "Action": ["ec2:RunInstances"],
       "Resource": "*"
     }]
   }
   ```
   Nómbrala `BloquearNuevasEC2`.
8. **Crea un grupo de prueba.** IAM → Grupos de usuarios → Crear grupo `lab-practicantes`, sin políticas. Es el grupo al que se le va a aplicar el freno. No metas tu usuario ahí.
9. **Crea el rol que usa Budgets.** IAM → Roles → Crear rol → Política de confianza personalizada:
   ```json
   {
     "Version": "2012-10-17",
     "Statement": [{
       "Effect": "Allow",
       "Principal": { "Service": "budgets.amazonaws.com" },
       "Action": "sts:AssumeRole"
     }]
   }
   ```
   Sigue sin agregar permisos, nómbralo `rol-budgets-acciones` y créalo. Luego entra al rol → Agregar permisos → Crear política insertada → JSON (cambia `TU_CUENTA` por tu número de cuenta):
   ```json
   {
     "Version": "2012-10-17",
     "Statement": [{
       "Effect": "Allow",
       "Action": ["iam:AttachGroupPolicy", "iam:DetachGroupPolicy"],
       "Resource": "arn:aws:iam::TU_CUENTA:group/lab-practicantes"
     }]
   }
   ```
   > El rol solo puede pegar y quitar políticas en ese grupo. Nada más. Es mínimo privilegio aplicado a un servicio.

**Presupuesto 2: por etiqueta, con acción**

10. **Crea otro presupuesto personalizado de costos.** `proyecto-navegando`, mensual, 5 USD.
11. **Filtra por etiqueta.** En el ámbito, filtra por Etiqueta → `proyecto` → `navegando`.
    > Si la etiqueta no aparece, es que no está activa como etiqueta de asignación de costos. Vuelve al lab básico.
12. **Umbral al 100 % real**, a tu correo.
13. **Agrega una acción a ese umbral.** Tipo: aplicar política de IAM. Rol: `rol-budgets-acciones`. Política: `BloquearNuevasEC2`. Destino: el grupo `lab-practicantes`.
14. **Elige que la acción requiera aprobación** (no automática). Así, cuando se cumpla el umbral, AWS te escribe y tú decides si aplicarla.
    > En una empresa real se pone automática para cuentas de práctica. Aquí la dejas manual para que no te tome por sorpresa.
15. **Crea el presupuesto.**

## Comprueba que funcionó
- En Presupuestos ves `ec2-mensual` con dos alertas (una real, una pronosticada) y `proyecto-navegando` con una acción.
- La columna de acciones de `proyecto-navegando` muestra la acción en espera (no ejecutada).
- En IAM, el grupo `lab-practicantes` todavía no tiene políticas: el freno solo se pega si se cumple el umbral y tú lo apruebas.

## Reto extra (opcional)
Crea un presupuesto de uso (no de costos) que te avise si pasas de 750 horas de EC2 al mes. ¿En qué se diferencia un presupuesto de uso de uno de costos y cuándo usarías cada uno?

## Limpieza
- Puedes dejar `ec2-mensual`: no tiene acciones y es gratis siempre.
- `proyecto-navegando` tiene una acción. Es gratis si es uno de tus 2 primeros con acciones. Si no vas a usarlo, bórralo: Presupuestos → márcalo → Eliminar.
- Si borras ese presupuesto, borra también en IAM el rol `rol-budgets-acciones`, la política `BloquearNuevasEC2` y el grupo `lab-practicantes`. No cuestan, pero un rol que nadie usa es un hueco de seguridad.
- Comprueba en Presupuestos que quedan solo los que decidiste conservar, y en IAM que el grupo `lab-practicantes` no existe o no tiene políticas.

## Así lo pregunta el examen

**1.** Una empresa quiere recibir una notificación ANTES de que su gasto mensual supere el monto definido, basándose en la tendencia del mes. ¿Qué debe configurar?
- A. Una alarma de CloudWatch sobre la CPU de EC2.
- B. Un presupuesto de AWS Budgets con alerta de tipo pronosticado. ✅
- C. Un reporte guardado en Cost Explorer.
- D. Una revisión en AWS Trusted Advisor.

*Por qué:* Budgets puede alertar sobre el costo pronosticado, no solo el real. Una alarma de CPU mide rendimiento, no plata; Cost Explorer muestra gasto pero no avisa contra un monto, y Trusted Advisor recomienda pero no vigila tu presupuesto.

**2.** Un equipo quiere que, si un proyecto supera su presupuesto, se impida automáticamente lanzar nuevas instancias. ¿Qué funcionalidad cumple esto con el MENOR esfuerzo?
- A. AWS Cost Explorer con filtros por etiqueta.
- B. Acciones de AWS Budgets que aplican una política de IAM. ✅
- C. AWS Pricing Calculator con un límite de gasto.
- D. Cost and Usage Report revisado cada mes.

*Por qué:* las acciones de Budgets aplican una política de IAM o una SCP, o detienen instancias EC2 o RDS, cuando se cruza un umbral. Cost Explorer y el Cost and Usage Report solo muestran datos, y la calculadora estima antes de construir: ninguno actúa sobre la cuenta.
