---
modulo: 11
nivel: intermedio
titulo: "Repaso en la consola: 10 servicios y tu diccionario de pistas"
servicios: [Amazon EC2, Amazon S3, AWS Lambda, Amazon RDS, Amazon DynamoDB, AWS IAM, Amazon CloudWatch, AWS CloudTrail, AWS Shield, AWS Trusted Advisor]
dominio_examen: "3 Tecnología y servicios en la nube y 2 Seguridad y cumplimiento"
tiempo: "45 min"
costo: "0 USD (no se crea nada)"
olvidado_un_mes: "0 USD"
creditos: ""
verificado: "2026-11-10 contra la documentación de AWS; falta recorrer las pantallas"
beta: true
---
**La misión:** pasar por 10 servicios clave en la consola, decir en una línea qué problema resuelve cada uno y terminar con tu propio diccionario de "palabra clave → servicio".

## Para qué te sirve
Muchas preguntas del examen se resuelven reconociendo una sola palabra. "DDoS" es Shield. "Quién hizo qué" es CloudTrail. Si esa conexión está en tu cabeza, contestas en 20 segundos y te sobra tiempo para las difíciles. Y verlo en la consola lo fija mejor que una lista.

## Antes de empezar
- Tu cuenta del curso, entrando con tu usuario IAM, en us-east-1.
- Tu hoja de errores del lab básico, si la hiciste.
- Costo: 0 USD. Solo vas a mirar, no vas a crear nada.

## Paso a paso

**El recorrido**

1. **Abre la barra de búsqueda de la consola** (arriba, o Alt+S en Windows, Option+S en Mac).
2. **Busca cada servicio de la tabla.** En el resultado, AWS muestra una descripción corta debajo del nombre. Léela. Luego abre el servicio y mira su panel unos segundos.
3. **Escribe tu línea en la columna "Qué problema resuelve", con tus palabras.** No copies la descripción de AWS. Si no puedes decirlo en una frase, todavía no lo tienes claro.

| # | Servicio | Qué problema resuelve (tu frase) |
|---|---|---|
| 1 | Amazon EC2 | |
| 2 | Amazon S3 | |
| 3 | AWS Lambda | |
| 4 | Amazon RDS | |
| 5 | Amazon DynamoDB | |
| 6 | AWS IAM | |
| 7 | Amazon CloudWatch | |
| 8 | AWS CloudTrail | |
| 9 | AWS Shield | |
| 10 | AWS Trusted Advisor | |

> Shield aparece en la consola junto a AWS WAF. Trusted Advisor puede mostrarse limitado en el plan Free; con ver qué categorías revisa es suficiente.

4. **Fíjate en el selector de región en cada uno.** Anota cuáles dicen "Global" (IAM es uno). Es otra pregunta típica.

**Tu diccionario de pistas**

5. **Copia esta lista y complétala.** Las primeras van de ejemplo. Agrega al menos 10 más sacadas de tus errores del simulacro y de los módulos del curso.

| Si la pregunta dice... | Piensa en... |
|---|---|
| DDoS | AWS Shield |
| Inyección SQL, filtrar tráfico web | AWS WAF |
| Quién hizo qué llamada a la API, auditoría | AWS CloudTrail |
| Métricas, alarmas, logs de la aplicación | Amazon CloudWatch |
| Sin servidores, pagar por ejecución | AWS Lambda |
| Base relacional administrada | Amazon RDS |
| NoSQL, milisegundos de latencia | Amazon DynamoDB |
| Almacenamiento de objetos, sitio estático | Amazon S3 |
| Alertar cuando gasto más de X | AWS Budgets |
| Estimar costos antes de construir | AWS Pricing Calculator |
| Reportes de cumplimiento (ISO, SOC) | AWS Artifact |
| Detectar amenazas con logs | Amazon GuardDuty |
| | |

6. **Ponte a prueba al revés.** Tapa la columna de la derecha y lee solo las pistas. Las que dudes, márcalas y vuelve al módulo donde se vio ese servicio.

## Comprueba que funcionó
Tienes las dos tablas llenas: 10 frases propias y al menos 22 pistas. Y al tapar la columna derecha aciertas casi todas sin mirar.

## Reto extra (opcional)
Elige 5 pares que se confunden y escribe la diferencia en una línea: CloudWatch vs CloudTrail, Shield vs WAF, RDS vs DynamoDB, Budgets vs Cost Explorer, Inspector vs GuardDuty. Esos pares son los distractores favoritos del examen.

## Limpieza
No hay nada que borrar. Solo abriste paneles y no creaste recursos. Guarda tu diccionario: es tu repaso de los últimos días antes del examen.

## Así lo pregunta el examen

**1.** Un auditor necesita saber qué usuario borró un bucket de S3 la semana pasada. ¿Qué servicio tiene ese registro?
- A. Amazon CloudWatch
- B. AWS CloudTrail ✅
- C. AWS Config
- D. Amazon Inspector

*Por qué:* CloudTrail guarda las llamadas a la API: quién, qué, cuándo y desde dónde. CloudWatch mide rendimiento y guarda logs de aplicaciones, Config registra cómo cambia la configuración de un recurso (no quién hizo la acción como foco principal) e Inspector busca vulnerabilidades.

**2.** Una tienda online recibe un ataque que inunda su sitio de tráfico para tumbarlo. ¿Qué servicio de AWS protege contra este tipo de ataque, y viene incluido sin costo adicional?
- A. AWS Shield Standard ✅
- B. AWS Shield Advanced
- C. Amazon GuardDuty
- D. AWS Firewall Manager

*Por qué:* inundar de tráfico es un ataque DDoS, y Shield Standard protege a todos los clientes de AWS sin costo extra. Shield Advanced también protege, pero se paga aparte. GuardDuty detecta amenazas en tus logs, y Firewall Manager administra reglas de firewall entre cuentas.
