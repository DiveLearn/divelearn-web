---
modulo: 9
nivel: intermedio
titulo: "Elige cómo pagar: bajo demanda, Savings Plans o Spot"
servicios: [AWS Pricing Calculator, Amazon EC2, Savings Plans, Amazon EC2 Spot Instances]
dominio_examen: "4 Facturación, precios y soporte (modelos de compra de cómputo)"
tiempo: "45 min"
costo: "0 USD (la calculadora no necesita cuenta)"
olvidado_un_mes: "0 USD"
creditos: ""
verificado: "2026-11-10 contra la documentación de AWS; falta recorrer calculator.aws para confirmar nombres de campos"
beta: true
---
**La misión:** estimar la misma arquitectura con tres formas de pago distintas, decidir cuál usar en cada pieza y entregar la estimación como lo harías en un trabajo.

## Para qué te sirve
En el módulo 1 hiciste una estimación simple. Aquí vas a lo que de verdad pregunta un jefe o un cliente: "¿y si nos comprometemos, cuánto ahorramos?". En el examen hay casi siempre una pregunta de qué modelo de compra va con qué carga: estable, que puede interrumpirse o impredecible.

## Antes de empezar
- No necesitas cuenta: calculator.aws es pública.
- Ten a mano tu enlace de la estimación del módulo 1, para comparar.
- Costo: 0 USD. Tiempo: 45 minutos.

## Paso a paso

**El caso**

Una tienda online pequeña tiene tres piezas:
- **Servidores web:** 2 instancias `t3.small` Linux, prendidas todo el mes, todo el año.
- **Procesamiento de fotos:** 1 instancia `c6i.large` Linux que corre 4 horas cada noche. Si se interrumpe, el trabajo se reintenta y no pasa nada.
- **Campañas:** en temporada de ofertas suben 2 instancias `t3.small` más por unas 100 horas al mes, sin fecha fija.

**Armar la estimación**

1. **Abre calculator.aws y crea una estimación.** Antes de agregar servicios, crea tres grupos: `Web`, `Fotos` y `Campañas`.
   > Los grupos ordenan la estimación por pieza de la arquitectura. En el trabajo eso hace que alguien más la entienda sin preguntarte.
2. **En el grupo Web, agrega Amazon EC2.** Región EE. UU. Este (Norte de Virginia), 2 instancias `t3.small`, uso constante de 730 horas al mes, modelo bajo demanda. Guarda y anota el total mensual.
3. **Duplica ese servicio dos veces** dentro del mismo grupo y cambia solo el modelo de precios:
   - Copia 1: Compute Savings Plans, 1 año, sin pago adelantado.
   - Copia 2: EC2 Instance Savings Plans, 3 años, pago total adelantado.
   > Anota el mensual y el pago adelantado de cada una. La de 3 años con todo adelantado es la más barata por mes, pero amarra la familia de instancia y la región.
4. **En el grupo Fotos, agrega EC2.** 1 instancia `c6i.large`, 4 horas al día (unas 120 horas al mes), bajo demanda. Duplica y cambia a Instancias de spot.
   > La calculadora usa un descuento promedio histórico de spot. El precio real cambia con la oferta y AWS puede recuperar la instancia con 2 minutos de aviso.
5. **En el grupo Campañas, agrega EC2.** 2 instancias `t3.small`, 100 horas al mes, bajo demanda.
6. **Llena esta tabla en tus notas:**

| Pieza | Bajo demanda | Savings Plan 1 año | Savings Plan 3 años | Spot |
|---|---|---|---|---|
| Web | | | | no aplica |
| Fotos | | no aplica | no aplica | |
| Campañas | | no aplica | no aplica | no aplica |

**Decidir**

7. **Escribe la decisión para cada pieza en una frase.** Pista: Web es estable (compromiso), Fotos tolera interrupciones (spot), Campañas es impredecible y corta (bajo demanda).
8. **Borra las copias que no elegiste.** Deja en la estimación solo la opción ganadora de cada grupo y mira el total final.
9. **Calcula el ahorro.** Compara el total final contra la versión todo bajo demanda. Escribe el porcentaje.
   > AWS dice que los Savings Plans ahorran hasta 72 % y spot hasta 90 % frente a bajo demanda. Tus números van a ser menores porque las instancias son pequeñas y spot solo aplica a una pieza.

**Entregar**

10. **Exporta.** En Mi estimación, usa Exportar y descarga el PDF y el CSV.
    > El PDF trae el enlace para compartir adentro. El CSV sirve para abrirlo en una hoja de cálculo y jugar con los números.
11. **Comparte.** Botón compartir → acepta el aviso → copia el enlace público. Pégalo en tus notas con la frase de decisión de cada pieza.

## Comprueba que funcionó
- Tienes una estimación con tres grupos y una sola opción por grupo.
- Tienes la tabla llena, el porcentaje de ahorro y una frase por pieza.
- Tienes el PDF, el CSV y el enlace público guardados.

## Reto extra (opcional)
Con tu cuenta abierta, busca Pricing Calculator dentro de Billing and Cost Management. Es la versión de la consola: guarda estimaciones en tu cuenta y puede usar tu uso real como punto de partida. Importa tu enlace público y mira qué cambia.

## Limpieza
No hay nada que borrar. La calculadora no crea recursos y el enlace público no cuesta. Si no quieres que nadie más vea la estimación, simplemente no compartas el enlace.

## Así lo pregunta el examen

**1.** Una empresa procesa videos por lotes cada noche. El trabajo puede detenerse y reanudarse sin problema y quiere el MENOR costo posible. ¿Qué modelo de compra debe usar?
- A. Instancias bajo demanda
- B. Instancias de spot ✅
- C. Hosts dedicados
- D. Savings Plans de 3 años

*Por qué:* spot es lo más barato y sirve justo para trabajos que toleran interrupciones. Bajo demanda cuesta más, los hosts dedicados son para licencias o cumplimiento y un Savings Plan exige pagar por un uso constante que esta carga no tiene.

**2.** Una aplicación corre las 24 horas, todo el año, y la empresa espera cambiar de familia de instancia y moverla a Lambda en el futuro. ¿Qué opción le da descuento con MÁS flexibilidad?
- A. EC2 Instance Savings Plans
- B. Instancias reservadas estándar
- C. Compute Savings Plans ✅
- D. Instancias de spot

*Por qué:* Compute Savings Plans aplica el descuento a cualquier familia, región, sistema operativo, y también a Fargate y Lambda. EC2 Instance Savings Plans y las reservadas estándar amarran la familia y la región, y spot no sirve para algo que no puede detenerse.
