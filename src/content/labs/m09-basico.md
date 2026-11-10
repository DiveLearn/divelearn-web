---
modulo: 9
nivel: basico
titulo: "Ponle nombre a cada peso: etiquetas y Cost Explorer"
servicios: [Amazon S3, AWS Resource Groups Tag Editor, AWS Billing and Cost Management, AWS Cost Explorer]
dominio_examen: "4 Facturación, precios y soporte (etiquetas de asignación de costos, Cost Explorer)"
tiempo: "30 min hoy + 10 min en dos días"
costo: "0 USD"
olvidado_un_mes: "0 USD (dos buckets casi vacíos)"
creditos: ""
verificado: "2026-11-10 contra la documentación de AWS; falta recorrer las pantallas"
beta: true
---
**La misión:** marcar tus recursos con etiquetas para que la factura te diga de qué proyecto viene cada costo, y leerla en Cost Explorer.

## Para qué te sirve
En una empresa la pregunta nunca es "¿cuánto gastamos?", es "¿quién lo gastó?". Las etiquetas responden eso. En el examen aparecen como la forma de repartir costos entre equipos, proyectos o clientes, y Cost Explorer como la herramienta para mirar el gasto que ya pasó.

## Antes de empezar
- Tu cuenta del módulo 1, entrando con tu usuario IAM, en us-east-1.
- Costo: 0 USD. Tiempo: 30 minutos hoy y 10 minutos en dos días.
- Ojo con la espera: AWS tarda hasta 24 horas en mostrar una etiqueta nueva para activarla, y hasta otras 24 horas en activarla. Por eso el lab tiene dos partes.

## Paso a paso

**Parte 1: etiquetar (hoy)**

1. **Decide tus etiquetas antes de crear nada.** Vas a usar dos claves: `proyecto` y `entorno`. Escríbelas siempre igual, en minúscula.
   > Las etiquetas distinguen mayúsculas. `Proyecto` y `proyecto` son dos claves distintas, y en la factura salen separadas.
2. **Crea un bucket de S3** con un nombre único, por ejemplo `navegando-etiquetas-tunombre-1`. En la sección Etiquetas agrega `proyecto = navegando` y `entorno = lab`.
3. **Crea un segundo bucket** (`navegando-etiquetas-tunombre-2`) con `proyecto = personal` y `entorno = lab`.
4. **Sube un archivo pequeño a cada uno.** Una foto o un `.txt`. Es para que haya algo de uso que medir.
5. **Busca lo que no tiene etiqueta.** Abre Resource Groups y Tag Editor → Editor de etiquetas. Región us-east-1, tipo de recurso "Todos los tipos de recursos admitidos" y busca.
   > Vas a ver tus dos buckets y lo que quede de labs anteriores. Lo que no tiene etiquetas es lo que nadie sabría a quién cobrarle.
6. **Etiqueta en lote.** Marca los recursos de labs anteriores que quieras conservar y agrégales `proyecto = navegando` desde el mismo Editor de etiquetas.
7. **Activa Cost Explorer** si nunca lo abriste. Billing and Cost Management → Cost Explorer. La primera vez AWS prepara los datos y tarda unas 24 horas.
   > Al activarlo, AWS también te configura Cost Anomaly Detection. No cuesta y te avisa si el gasto se dispara raro.

**Parte 2: activar y mirar (en dos días)**

8. **Activa las etiquetas.** Billing and Cost Management → Etiquetas de asignación de costos → pestaña de etiquetas definidas por el usuario. Busca `proyecto` y `entorno`, márcalas y elige Activar.
   > Si todavía no aparecen, espera un día más. Es normal.
9. **Mira también las etiquetas generadas por AWS.** En la otra pestaña está `aws:createdBy`, que AWS pone sola y dice quién creó cada recurso. Actívala también.
10. **Abre Cost Explorer.** Elige rango "Últimos 3 meses" y granularidad mensual. Agrupa por Servicio.
11. **Quita los créditos de la vista.** En los filtros, en Tipo de cargo, excluye Crédito.
    > Con el plan Free los créditos pagan todo, así que sin este filtro casi todo sale en 0. Así ves lo que de verdad consumiste.
12. **Agrupa por la etiqueta `proyecto`.** Cuando la activación termine (puede tardar otras 24 horas), vas a ver barras separadas para `navegando`, `personal` y "Sin etiqueta".
13. **Guarda el reporte.** Botón Guardar en la biblioteca de reportes, con el nombre `Gasto por proyecto`.

## Comprueba que funcionó
- En Etiquetas de asignación de costos, `proyecto` y `entorno` dicen Activa.
- En Cost Explorer agrupado por `proyecto` ves al menos una barra con nombre y otra "Sin etiqueta".
- Tu reporte `Gasto por proyecto` aparece en la biblioteca de reportes.

## Reto extra (opcional)
En Cost Explorer, cambia la granularidad a diaria y busca el día en que más gastaste en todo el curso. ¿Qué lab era? Si ves pronóstico del mes, compáralo con tu presupuesto de 10 USD del módulo 1.

## Limpieza
- Si vas a hacer el lab avanzado de este módulo, deja los buckets: lo vas a usar para el presupuesto por etiqueta.
- Si no, vacía cada bucket (Vaciar) y luego elimínalo. Comprueba en S3 que no aparecen.
- Las etiquetas activadas, Cost Explorer y el reporte guardado no cuestan. Ojo: usar Cost Explorer en la consola es gratis, pero su API cobra por consulta. Aquí no la usamos.

## Así lo pregunta el examen

**1.** Una empresa tiene tres departamentos que usan la misma cuenta de AWS y quiere saber cuánto gasta cada uno. ¿Qué debe hacer?
- A. Crear un usuario raíz por departamento.
- B. Etiquetar los recursos por departamento y activar esas etiquetas como etiquetas de asignación de costos. ✅
- C. Usar una región distinta para cada departamento.
- D. Comprar un Savings Plan por departamento.

*Por qué:* las etiquetas de asignación de costos separan el gasto dentro de una misma cuenta. Solo hay un usuario raíz por cuenta, separar por región no es un método de reparto de costos y los Savings Plans bajan el precio pero no dicen quién gastó.

**2.** ¿Qué herramienta permite ver y filtrar el gasto de los últimos meses en gráficos y pronosticar el gasto futuro?
- A. AWS Pricing Calculator
- B. AWS Budgets
- C. AWS Cost Explorer ✅
- D. AWS Trusted Advisor

*Por qué:* Cost Explorer muestra hasta 13 meses de gasto pasado con filtros y agrupaciones, y un pronóstico. La calculadora estima antes de construir, Budgets alerta contra un monto y Trusted Advisor da recomendaciones, no gráficos de gasto.
