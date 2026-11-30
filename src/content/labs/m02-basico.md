---
modulo: 2
nivel: basico
titulo: "Que un inspector revise tus planos: AWS Well-Architected Tool"
servicios: [AWS Well-Architected Tool]
dominio_examen: "1 Conceptos de la nube (AWS Well-Architected Framework)"
tiempo: "40 min"
costo: "0 USD (la herramienta no cobra)"
olvidado_un_mes: "0 USD"
creditos: ""
verificado: "2026-11-10 contra la documentación de AWS; falta recorrer las pantallas"
beta: true
---
**La misión:** revisar una aplicación de práctica con las preguntas oficiales de AWS y salir con una lista de lo que hay que mejorar, ordenada por riesgo.

## Para qué te sirve
Construir algo que funciona es fácil. Construir algo seguro, que no se caiga y que no cueste de más es otra cosa. AWS ordena esas buenas prácticas en seis pilares, y el examen pregunta mucho por ellos: te describen un problema y tienes que decir de qué pilar se trata. Hoy los recorres con una herramienta real.

## Antes de empezar
- Tu cuenta del módulo 1, entrando con tu usuario IAM, en us-east-1.
- Costo: 0 USD. Tiempo: 40 minutos.
- Los seis pilares: excelencia operativa, seguridad, fiabilidad, eficiencia del rendimiento, optimización de costos y sostenibilidad.

## Paso a paso

**Definir la carga de trabajo**

1. **Abre AWS Well-Architected Tool.** Búscalo en la barra de arriba de la consola.
2. **Elige Definir carga de trabajo (Define workload)** y llena:
   - Nombre: `tienda-practica`.
   - Descripción: `Tienda online de práctica del curso`.
   - Propietario de la revisión: tu nombre.
   - Entorno: preproducción.
   - Regiones: EE. UU. Este (Norte de Virginia).
   - Lo demás es opcional. No actives Trusted Advisor ni Jira.
3. **Siguiente.** Salta el paso del perfil (profile).
4. **Lentes.** Deja marcado AWS Well-Architected Framework, que viene por defecto, y confirma para crear la carga de trabajo.
   > Un lente es un set de preguntas. Hay otros para casos especiales (serverless, IA, finanzas), pero el del examen es este.

**La revisión**

5. **Inicia la revisión (Start reviewing).** A la izquierda ves los seis pilares con sus preguntas.
6. **Imagina esta tienda:** un solo servidor en una sola zona de disponibilidad, sin copias de seguridad, todos entran con el usuario raíz y nadie mira cuánto se gasta.
7. **Contesta tres preguntas con esa tienda en mente:**
   - Seguridad: la primera pregunta, sobre cómo se manejan las cuentas y credenciales. Marca solo lo que esa tienda sí hace (casi nada).
   - Fiabilidad: busca la pregunta sobre copias de seguridad de los datos. Marca "Ninguna de estas".
   - Optimización de costos: busca la pregunta sobre cómo se supervisa el uso y el costo. Marca "Ninguna de estas".
   > En cada buena práctica hay un enlace Info. Ábrelo en al menos una: ahí AWS te explica qué significa y cómo se hace.
8. **Escribe una nota** en alguna de las preguntas. Por ejemplo: "Pendiente: activar MFA y dejar de usar el raíz". Las notas salen en el informe.
9. **Guarda y sal (Save and exit).**

**El resultado**

10. **Mira el resumen de la carga de trabajo.** Ves cuántos riesgos altos (HRI) y medios quedaron.
11. **Abre el plan de mejora (Improvement plan).** Es la lista de lo que hay que arreglar, con los riesgos altos primero y un enlace a la guía de cada uno.
12. **Guarda un hito (Save milestone)** con el nombre `v1-revision-inicial`. Es una foto del estado de hoy para comparar después.
13. **Genera el informe (Generate report).** Se descarga un PDF. Guárdalo en tus notas del curso.

**Tu turno de arquitecta o arquitecto**

14. **Contesta en tus notas, en una frase cada uno:** ¿qué pilar se rompe en cada caso?
    - La tienda se cae cada vez que hay una venta grande.
    - Un empleado que ya se fue todavía puede entrar.
    - La factura llegó al triple y nadie sabe por qué.
    - Las páginas cargan lento para clientes de otro país.

## Comprueba que funcionó
- Tienes el PDF del informe con al menos un riesgo alto.
- En la carga de trabajo aparece el hito `v1-revision-inicial`.
- Tus cuatro frases nombran un pilar cada una. (Esperado: fiabilidad, seguridad, optimización de costos y eficiencia del rendimiento.)

## Reto extra (opcional)
Vuelve a la pregunta de copias de seguridad, marca las prácticas como si ya hicieras backups automáticos, guarda y mira cómo baja el número de riesgos en el plan de mejora. Guarda un segundo hito y compáralos.

## Limpieza
La herramienta no cobra, así que puedes dejar la carga de trabajo para el módulo 10, donde haces una revisión completa. Si prefieres borrarla: Cargas de trabajo → selecciona `tienda-practica` → Eliminar. No queda nada cobrando.

## Así lo pregunta el examen

**1.** Una empresa quiere que su aplicación se recupere sola de las fallas y siga funcionando cuando aumenta la demanda. ¿Qué pilar del AWS Well-Architected Framework describe esto?
- A. Excelencia operativa
- B. Seguridad
- C. Fiabilidad ✅
- D. Sostenibilidad

*Por qué:* fiabilidad es que la carga de trabajo haga lo que debe, se recupere de fallas y se ajuste a la demanda. Excelencia operativa trata de cómo se opera y mejora el día a día, seguridad de proteger datos y accesos, y sostenibilidad de reducir el impacto ambiental.

**2.** ¿Qué herramienta de AWS permite revisar una carga de trabajo contra las buenas prácticas de los seis pilares y obtener un plan de mejora?
- A. AWS Trusted Advisor
- B. AWS Well-Architected Tool ✅
- C. AWS Config
- D. AWS Health Dashboard

*Por qué:* el Well-Architected Tool te hace las preguntas de cada pilar y te entrega los riesgos y el plan de mejora. Trusted Advisor revisa tu cuenta automáticamente y da recomendaciones, pero no hace la revisión por pilares con preguntas; Config registra cambios de configuración y Health Dashboard avisa de eventos de AWS que te afectan.
