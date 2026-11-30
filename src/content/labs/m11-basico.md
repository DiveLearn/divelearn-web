---
modulo: 11
nivel: basico
titulo: "Ensayo general: tu simulacro cronometrado"
servicios: [AWS Skill Builder, AWS Certification]
dominio_examen: "Los 4 dominios del CLF-C02: Conceptos 24%, Seguridad 30%, Tecnología 34%, Facturación 12%"
tiempo: "60 min"
costo: "0 USD (el set oficial de preguntas es gratis en Skill Builder)"
olvidado_un_mes: "0 USD"
creditos: ""
verificado: "2026-11-10 contra la documentación de AWS; falta recorrer las pantallas"
beta: true
---
**La misión:** sentarte a contestar preguntas oficiales con reloj, como el día del examen, y salir con una lista clara de qué repasar.

## Para qué te sirve
Llegaste al final del curso. Ahora toca saber dónde estás de verdad, no dónde crees que estás. Un simulacro con tiempo te muestra dos cosas que leer no te muestra: si te alcanza el reloj y en qué dominio se te van los puntos.

## Antes de empezar
- Una cuenta gratis de AWS Skill Builder (skillbuilder.aws). No es la misma cuenta de la consola de AWS; se crea aparte.
- Una hoja (papel, Excel o tus notas) para el registro de errores.
- Un lugar tranquilo, celular lejos y un cronómetro.
- Costo: 0 USD. Tiempo: una hora.

**Cómo es el examen de verdad**

| Dato | CLF-C02 |
|---|---|
| Preguntas | 65 (50 puntúan, 15 no puntúan y no sabes cuáles son) |
| Tiempo | 90 minutos |
| Puntaje | De 100 a 1.000, apruebas con 700 |
| Tipos | Opción única (1 de 4) y respuesta múltiple (2 o más de 5) |
| Preguntas sin contestar | Cuentan como malas. Adivinar no resta |
| Dominio 1, Conceptos de la nube | 24% |
| Dominio 2, Seguridad y cumplimiento | 30% |
| Dominio 3, Tecnología y servicios | 34% |
| Dominio 4, Facturación, precios y soporte | 12% |

> El puntaje es compensatorio: no tienes que aprobar cada dominio, solo el total. Pero Seguridad y Tecnología suman 64%, ahí se gana o se pierde.

## Paso a paso

**Prepara el simulacro**

1. **Entra a skillbuilder.aws** y busca en el catálogo "Cloud Practitioner Official Practice Question Set". La versión vigente dice CLF-C02. Si la ves en español, puedes usarla, pero el examen lo vas a leer igual de bien en inglés si practicas en inglés.
   > Es un set gratis de 20 preguntas con explicación de cada respuesta. El examen de práctica completo de 65 preguntas (Official Practice Exam) pide suscripción de pago a Skill Builder.
2. **Calcula tu tiempo.** El examen te da unos 83 segundos por pregunta. Para 20 preguntas, pon el cronómetro en 28 minutos.
3. **Arma tu hoja de registro** antes de empezar:

| # | Dominio | ¿Bien? | Por qué fallé (no sabía / leí mal / dudé entre dos) | Palabra clave que se me pasó |
|---|---|---|---|---|
| 1 | | | | |
| 2 | | | | |

**Haz el simulacro**

4. **Arranca el reloj y contesta todo de corrido.** Sin pausar, sin buscar en Google, sin volver a los apuntes.
5. **Si una pregunta te traba más de un minuto, marca una respuesta y sigue.** En el examen real puedes marcarla para revisión; aquí anota el número en tu hoja.
6. **Lee la última frase de cada pregunta dos veces.** Ahí están las trampas: "MÁS rentable", "MENOS esfuerzo operativo", "elige DOS".
7. **Cuando suene el reloj, para.** Lo que no alcanzaste cuenta como mala, igual que en el examen.

**Revisa (esta es la parte que más enseña)**

8. **Lee la explicación de TODAS las preguntas**, también las que acertaste. A veces acertaste por suerte.
9. **Llena tu hoja.** Para cada error escribe el dominio y por qué fallaste. Sé honesta contigo: "leí mal" y "no sabía" se arreglan distinto.
10. **Saca tu porcentaje por dominio.** Cuenta cuántas acertaste en cada uno sobre cuántas había.
    > Una guía práctica: si en un set de práctica pasas de 80%, vas bien. Menos de 70% en un dominio es tu prioridad de repaso. No es una regla oficial de AWS, es una meta para estudiar con margen.

## Comprueba que funcionó
Tienes tres cosas escritas: tu porcentaje total, tu porcentaje por dominio y la lista de errores con su causa. Con eso sabes exactamente qué módulos del curso volver a mirar.

## Reto extra (opcional)
Haz un simulacro completo de 65 preguntas en 90 minutos. Puedes usar el Official Practice Exam si tienes suscripción a Skill Builder, o juntar 65 preguntas de los quizzes de los módulos del curso respetando la proporción de cada dominio (unas 16 de Conceptos, 19 de Seguridad, 22 de Tecnología y 8 de Facturación). Fíjate si te sobra o te falta tiempo.

## Limpieza
No hay nada que borrar. No usaste la consola de AWS. Guarda tu hoja de registro: la vas a usar en el lab intermedio.

## Así lo pregunta el examen

**1.** Según el modelo de responsabilidad compartida, ¿cuál de estas tareas es responsabilidad del CLIENTE?
- A. Mantener la seguridad física de los centros de datos.
- B. Parchar el hipervisor de Amazon EC2.
- C. Configurar los grupos de seguridad de sus instancias. ✅
- D. Reemplazar discos dañados en los servidores de AWS.

*Por qué:* los grupos de seguridad son configuración tuya: decides qué tráfico entra. A, B y D son seguridad "de" la nube, que le toca a AWS: el edificio, el hipervisor y el hardware.

**2.** Una empresa quiere pagar menos por servidores que van a estar prendidos todo el día durante los próximos 3 años. ¿Qué opción es la MÁS rentable?
- A. Instancias bajo demanda.
- B. Instancias Spot.
- C. Savings Plans o instancias reservadas a 3 años. ✅
- D. Hosts dedicados bajo demanda.

*Por qué:* cuando el uso es constante y predecible, comprometerte a largo plazo da el mayor descuento. Bajo demanda es lo más caro por hora, Spot puede interrumpirse (no sirve para algo que debe estar siempre prendido) y los hosts dedicados se pagan por cumplimiento o licencias, no por ahorro.
