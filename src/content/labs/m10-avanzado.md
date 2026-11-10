---
modulo: 10
nivel: avanzado
titulo: "El consejero de a bordo: Trusted Advisor en simulación"
servicios: [AWS Trusted Advisor, AWS Support, AWS Compute Optimizer, AWS Budgets]
dominio_examen: "4 Facturación, precios y soporte (Trusted Advisor y planes) y 2 Seguridad"
tiempo: "45 min"
costo: "0 USD (es un escenario, no crea recursos)"
olvidado_un_mes: "0 USD"
creditos: ""
verificado: "2026-11-10 contra la documentación de AWS; falta confirmar con una cuenta nueva si el plan Free deja abrir Trusted Advisor"
beta: true
---
**La misión:** leer un informe de Trusted Advisor como lo haría la persona de infraestructura de una empresa: clasificar cada hallazgo, decidir qué se arregla primero y con qué.

## Para qué te sirve
Trusted Advisor revisa tu cuenta contra buenas prácticas y te dice qué arreglar. Con el plan Free de AWS no lo puedes usar completo, así que aquí trabajas con un informe de ejemplo. En el examen sale seguro: sus categorías, qué plan de soporte da todas las comprobaciones y en qué se diferencia de otras herramientas.

## Antes de empezar
- Tu cuenta, entrando con tu usuario IAM (opcional, solo para el paso 1).
- Una hoja o tus notas para la tabla.
- Costo: 0 USD. No se crea nada.

## Paso a paso

**Mira lo que sí tienes**

1. **Busca Trusted Advisor en la consola.** Si te deja entrar, vas a ver las comprobaciones que vienen con el plan de soporte Básico: algunas de seguridad (MFA en el raíz, permisos de buckets S3, grupos de seguridad con puertos abiertos, uso de IAM, snapshots públicos) y las de cuotas de servicio. El resto aparece bloqueado.
   > Si con el plan Free no te deja abrirlo, no pasa nada: sigue con el escenario. Trusted Advisor no está en la lista de servicios del plan Free.
2. **Si entraste, revisa la de MFA en la cuenta raíz.** Debería estar en verde gracias al módulo 1. Ese verde lo ganaste tú.

**El escenario**

Eres la persona de infraestructura de "Café Andino", una tienda online con plan Business. Este lunes Trusted Advisor muestra estos hallazgos:

| # | Hallazgo | Estado |
|---|---|---|
| 1 | 3 instancias EC2 con uso de CPU menor a 10 % los últimos 14 días | Amarillo |
| 2 | Grupo de seguridad con el puerto 22 abierto a 0.0.0.0/0 | Rojo |
| 3 | La cuenta raíz no tiene MFA activado | Rojo |
| 4 | 2 direcciones IP elásticas sin asociar a ninguna instancia | Amarillo |
| 5 | La base de datos RDS de producción no está en Multi-AZ | Amarillo |
| 6 | Un bucket S3 permite listar su contenido a cualquiera | Rojo |
| 7 | Uso del 85 % de la cuota de VPC por región | Amarillo |
| 8 | Un balanceador de carga sin instancias registradas detrás | Amarillo |
| 9 | Volúmenes EBS sin snapshots recientes | Amarillo |
| 10 | Instancias EC2 con CPU alta más del 90 % del tiempo | Amarillo |
| 11 | Un snapshot de EBS es público | Rojo |
| 12 | Volumen EBS sin adjuntar a ninguna instancia | Amarillo |

> Rojo significa que se recomienda actuar. Amarillo, que se recomienda investigar. Verde, que no hay problema.

**Clasificar**

3. **Pon cada hallazgo en su categoría.** Trusted Advisor usa seis: Optimización de costos, Rendimiento, Seguridad, Tolerancia a fallos, Cuotas de servicio y Excelencia operativa. Escribe el número del hallazgo junto a la categoría.
4. **Marca cuáles verías con el plan Básico.** Pon una B a los que también aparecerían en una cuenta con soporte Básico.
5. **Ordena por prioridad.** Primero rojos de seguridad, después lo que puede tumbar producción, después la plata. Escribe tu top 3.
6. **Para cada hallazgo de tu top 3, escribe la acción y el servicio.** Por ejemplo: "2 → cerrar el puerto 22 y entrar por Session Manager de Systems Manager".
7. **Escribe qué herramienta complementa a Trusted Advisor en cada caso:**
   - Para decidir a qué tamaño bajar las instancias del hallazgo 1.
   - Para que te avisen si el gasto se va a pasar del presupuesto.
   - Para revisar la arquitectura completa contra las buenas prácticas.

## Comprueba que funcionó
Compara con la clave:

- **Optimización de costos:** 1, 4, 8, 12.
- **Rendimiento:** 10.
- **Seguridad:** 2, 3, 6, 11.
- **Tolerancia a fallos:** 5, 9.
- **Cuotas de servicio:** 7.
- **Con plan Básico (B):** 2, 3, 6, 11 y 7. Las de costos, rendimiento y tolerancia a fallos piden Business o superior.
- **Top 3 esperado:** 3 (MFA del raíz), 6 o 11 (datos expuestos) y 2 (puerto 22 abierto). Los tres son rojos de seguridad. El 5 (Multi-AZ) va justo después.
- **Herramientas del paso 7:** AWS Compute Optimizer, AWS Budgets y AWS Well-Architected Tool.

Si clasificaste al menos 10 de 12 bien, lo lograste.

## Reto extra (opcional)
Busca en la documentación de AWS la lista de comprobaciones de Trusted Advisor y encuentra una de Excelencia operativa. ¿Por qué crees que ninguno de los 12 hallazgos del escenario cayó ahí?

## Limpieza
No hay nada que borrar. Es un escenario en papel.

## Así lo pregunta el examen

**1.** ¿Qué plan de soporte es el MÍNIMO que da acceso a todas las comprobaciones de AWS Trusted Advisor?
- A. Basic
- B. Developer
- C. Business ✅
- D. Enterprise

*Por qué:* desde Business se desbloquean todas las comprobaciones. Basic y Developer solo traen las básicas de seguridad y las de cuotas de servicio, y Enterprise también las tiene, pero no es el mínimo. Para el trabajo: AWS retira Business el 1 de enero de 2027 y su reemplazo es Business Support+.

**2.** Una empresa quiere una herramienta que revise su cuenta y le recomiende cómo reducir costos, mejorar la seguridad y evitar llegar a los límites de servicio. ¿Cuál es?
- A. AWS Trusted Advisor ✅
- B. AWS Cost Explorer
- C. Amazon GuardDuty
- D. AWS Health Dashboard

*Por qué:* Trusted Advisor revisa la cuenta y da recomendaciones de costos, rendimiento, seguridad, tolerancia a fallos, cuotas de servicio y excelencia operativa. Cost Explorer solo muestra gasto, GuardDuty detecta amenazas y Health informa eventos de AWS, no recomienda mejoras.
