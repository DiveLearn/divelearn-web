---
modulo: 10
nivel: intermedio
titulo: "Revisión de bitácora: tu carga en la Well-Architected Tool"
servicios: [AWS Well-Architected Tool]
dominio_examen: "1 Conceptos de la nube (marco Well-Architected) y 4 Facturación (pilar de optimización de costos)"
tiempo: "60 min"
costo: "0 USD (la Well-Architected Tool es gratis)"
olvidado_un_mes: "0 USD"
creditos: ""
verificado: "2026-11-10 contra la documentación de AWS; falta recorrer las pantallas"
beta: true
---
**La misión:** hacerle una revisión completa a una carga real del curso en el pilar de costos (o seguridad), y salir con un plan de mejora de tres acciones y un reporte en PDF.

## Para qué te sirve
En el módulo 2 conociste la herramienta. Aquí la usas como en una consultoría de verdad: respondes con honestidad, AWS te marca los riesgos y tú decides qué arreglar primero. En el examen el marco Well-Architected sale seguro: sus seis pilares y qué significa cada uno.

## Antes de empezar
- Tu cuenta, entrando con tu usuario IAM, en us-east-1.
- Elige una carga que conozcas del curso: la web estática de S3, el servidor EC2 con balanceador del módulo 5 o la app con base de datos del módulo 6. No necesita estar prendida: vas a responder sobre cómo la armaste.
- Costo: 0 USD. Tiempo: 60 minutos, sin prisa.

## Paso a paso

**Definir la carga**

1. **Abre la Well-Architected Tool** y elige Definir carga de trabajo.
2. **Llena lo básico.** Nombre `navegando-web-m05` (o el de tu carga), una descripción de una línea, tu nombre como propietario, entorno Preproducción y región us-east-1.
3. **Prioridad de pilares.** Si tu enfoque es plata, pon Optimización de costos primero. Si es protección, Seguridad.
   > La prioridad ordena el plan de mejora al final. No cambia las preguntas.
4. **Lente.** Deja aplicada la lente AWS Well-Architected Framework y guarda.

**Hacer la revisión**

5. **Inicia la revisión** y ve directo al pilar que elegiste. Cada pilar tiene unas diez preguntas, numeradas COST 1, COST 2... o SEC 1, SEC 2...
6. **Responde cada pregunta con lo que de verdad hiciste.** Marca solo las prácticas que cumpliste. Si una no aplica a tu carga, usa la opción "Ninguna de estas" o márcala como no aplicable y escribe en las notas por qué.
   > Ejemplo de honestidad: en COST, "¿implementaste etiquetas?". Si hiciste el lab básico del módulo 9, sí. Si no, no la marques. Una revisión con todo marcado no te sirve para nada.
7. **Abre el enlace de ayuda de una pregunta que no entiendas.** Cada práctica enlaza a la guía del marco. Lee una completa.
8. **Usa las notas.** En al menos tres preguntas, escribe en una línea qué tienes hoy. Eso es lo que lee quien revise después.
9. **Guarda un hito.** Cuando termines el pilar, elige Guardar hito con el nombre `revision-inicial`.
   > El hito es una foto del estado de hoy. Sirve para comparar cuando mejores.

**El plan de mejora**

10. **Abre el Plan de mejora** de la lente. Vas a ver los riesgos altos (HRI) y medios (MRI), ordenados por tu prioridad de pilares.
11. **Elige tres.** Para cada uno escribe en tus notas: qué riesgo es, qué vas a hacer y con qué servicio de AWS. Por ejemplo: "COST, no tengo alertas por pronóstico → presupuesto con alerta pronosticada en AWS Budgets".
12. **Cambia el estado de mejora** de la carga a "No iniciado" en sus propiedades. Así queda registrado que hay trabajo pendiente.
13. **Genera el reporte.** Desde la carga, Generar reporte. Descarga el PDF.

## Comprueba que funcionó
- Tu carga tiene el pilar elegido con todas las preguntas respondidas.
- Existe el hito `revision-inicial`.
- Tienes el PDF del reporte y tres acciones escritas, cada una con un servicio de AWS.

## Reto extra (opcional)
Haz una de las tres acciones de verdad (por ejemplo, el presupuesto por pronóstico del lab avanzado del módulo 9). Vuelve a la revisión, actualiza esa respuesta y guarda un segundo hito. Compara los dos hitos: ¿bajó un riesgo?

## Limpieza
La Well-Architected Tool no cobra. Puedes dejar la carga como evidencia de tu aprendizaje. Si la quieres borrar: Cargas de trabajo → márcala → Eliminar, y comprueba que ya no aparece en la lista.

## Así lo pregunta el examen

**1.** ¿Qué pilar del marco AWS Well-Architected se enfoca en evitar gastos innecesarios y entender en qué se va la plata?
- A. Excelencia operativa
- B. Eficiencia del rendimiento
- C. Optimización de costos ✅
- D. Sostenibilidad

*Por qué:* optimización de costos trata de pagar solo lo que necesitas y saber quién gasta. Excelencia operativa es cómo operas y mejoras, eficiencia del rendimiento es usar bien los recursos para la demanda y sostenibilidad es reducir el impacto ambiental.

**2.** Una empresa quiere comparar su arquitectura contra las buenas prácticas de AWS y obtener un plan de mejora sin costo. ¿Qué debe usar?
- A. AWS Well-Architected Tool ✅
- B. AWS Pricing Calculator
- C. AWS Health Dashboard
- D. Amazon Inspector

*Por qué:* la Well-Architected Tool revisa una carga contra el marco y entrega riesgos y un plan de mejora, gratis. La calculadora estima costos, Health muestra eventos de AWS e Inspector busca vulnerabilidades de software, no revisa la arquitectura completa.
