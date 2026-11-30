---
modulo: 1
nivel: intermedio
titulo: "Presupuesta el viaje: ¿cuánto te duran los créditos?"
servicios: [AWS Pricing Calculator, Amazon EC2, Amazon EBS, Amazon S3]
dominio_examen: "4 Facturación, precios y soporte"
tiempo: "35 min"
costo: "0 USD (la calculadora no necesita cuenta)"
olvidado_un_mes: "0 USD"
creditos: ""
verificado: "2026-11-10, falta recorrer calculator.aws para confirmar nombres de campos"
beta: true
---
**La misión:** estimar cuánto cuesta al mes una página web pequeña en AWS y calcular cuántos meses te la pagan tus créditos.

## Para qué te sirve
El miedo a la factura se quita sabiendo el número antes de construir. En el trabajo te van a pedir "¿y eso cuánto cuesta?", y en el examen la Pricing Calculator aparece como la respuesta a "estimar antes de desplegar".

## Antes de empezar
- No necesitas cuenta: calculator.aws es pública.
- Costo: 0 USD. Tiempo: 35 minutos.

## Paso a paso
1. **Abre calculator.aws** y elige crear estimación.
2. **Agrega Amazon EC2.** Busca EC2 y configúralo:
   - Descripción: `Servidor web`.
   - Región: EE. UU. Este (Norte de Virginia).
   - Tipo de instancia: `t3.micro` (Linux).
   - Modelo de precios: bajo demanda, 730 horas al mes (prendido todo el mes).
   - Almacenamiento EBS: `gp3`, 20 GB.
3. **Guarda y agrega Amazon S3.** S3 Standard, 5 GB, y unas 10.000 solicitudes GET al mes (las fotos de la página).
4. **Mira el total mensual.** Anótalo.
   > Debería darte entre 8 y 12 USD al mes. Si te da mucho más, revisa que no hayas elegido Windows o un tipo de instancia grande.
5. **Haz la cuenta de los créditos.** Divide 100 USD entre el total mensual. Ese es el número de meses que tus créditos pagarían esa página prendida todo el tiempo.
6. **Cambia el modelo de precios.** En EC2, prueba un Savings Plan de 1 año. Mira cuánto baja.
   > Con el plan Free no puedes comprar Savings Plans, pero entender la diferencia es pregunta segura del examen.
7. **Cambia la región a América del Sur (São Paulo)** y compara el total.
8. **Comparte la estimación.** Botón compartir → copia el enlace. Pégalo en tus notas del curso.

## Comprueba que funcionó
Tienes un enlace público de tu estimación con EC2 y S3, y tres números anotados: total en Virginia, total en São Paulo y meses que te duran los créditos.

## Reto extra (opcional)
Agrega un Application Load Balancer a la estimación. ¿Cuánto sube? Ese es el recurso que más gente olvida prendido en el módulo 5.

## Limpieza
No hay nada que borrar. La calculadora no crea recursos.

## Así lo pregunta el examen

**1.** Un equipo quiere saber cuánto le costará una arquitectura nueva ANTES de desplegarla. ¿Qué herramienta debe usar?
- A. AWS Cost Explorer
- B. AWS Pricing Calculator ✅
- C. AWS Budgets
- D. AWS Cost and Usage Report

*Por qué:* la calculadora estima sin tener nada desplegado. Cost Explorer y el Cost and Usage Report analizan gastos que ya ocurrieron, y Budgets alerta sobre ellos.

**2.** ¿Por qué el mismo servidor cuesta distinto en Norte de Virginia y en São Paulo?
- A. Porque São Paulo tiene menos zonas de disponibilidad.
- B. Porque los precios de AWS varían por región. ✅
- C. Porque en São Paulo se cobra en reales.
- D. Porque Norte de Virginia está dentro de la capa gratuita y São Paulo no.

*Por qué:* cada región tiene su propio precio por costos locales (energía, impuestos, infraestructura). La cantidad de AZs no fija el precio, AWS factura en dólares y los créditos aplican en todas las regiones.
