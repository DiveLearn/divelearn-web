---
modulo: 1
nivel: avanzado
titulo: "Lee el mapa del mundo: regiones y zonas desde la terminal"
servicios: [AWS Global Infrastructure, AWS CloudShell, Amazon EC2]
dominio_examen: "3 Tecnología y servicios en la nube (infraestructura global)"
tiempo: "40 min"
costo: "0 USD (CloudShell no cobra)"
olvidado_un_mes: "0 USD"
creditos: ""
verificado: "2026-11-10 contra la documentación; comandos por probar en CloudShell"
beta: true
---
**La misión:** elegir la región correcta para una empresa con argumentos, no a ojo, usando la consola, la terminal de AWS y el mapa de latencia de DiveLearn.

## Para qué te sirve
"¿En qué región lo pongo?" es la primera decisión de cualquier proyecto, y el examen la pregunta de varias formas: latencia, leyes de datos, precio y servicios disponibles. Aquí la tomas tú con datos.

## Antes de empezar
- Tu cuenta del lab básico, entrando con tu usuario IAM.
- Costo: 0 USD. No se crea nada.

## Paso a paso

**En la consola**

1. **Abre el selector de región** (arriba a la derecha). Fíjate cómo se agrupan por continente y que cada una tiene un nombre (Norte de Virginia) y un código (`us-east-1`).
2. **Busca las regiones que dicen "no habilitada".** Son regiones opt-in: hay que activarlas a mano antes de usarlas. No actives ninguna.
3. **Prueba que EC2 es regional.** Abre EC2 en us-east-1, mira el panel, cambia a São Paulo y vuelve a mirar. Lo que existe en una región no aparece en la otra.
4. **Mira un servicio global.** Abre IAM: el selector de región dice "Global". Tus usuarios existen en todas partes.

**En la terminal (CloudShell)**

5. **Abre CloudShell**, el ícono de terminal en la barra de arriba, estando en us-east-1.
6. **Cuenta las regiones habilitadas:**
   ```bash
   aws ec2 describe-regions --query "Regions[].RegionName" --output table
   ```
7. **Mira las zonas de disponibilidad de Virginia:**
   ```bash
   aws ec2 describe-availability-zones --region us-east-1 \
     --query "AvailabilityZones[].[ZoneName,ZoneId]" --output table
   ```
   > Vas a ver dos columnas: el nombre (`us-east-1a`) y el ID (`use1-az1`). El nombre se asigna distinto en cada cuenta; el ID es el centro de datos real. Por eso, para coordinar con otra cuenta, se usa el ID.
8. **Haz lo mismo para São Paulo** cambiando `--region sa-east-1`. ¿Cuántas zonas tiene?

**La decisión**

9. **Mide tu latencia.** Abre divelearn.cloud/recursos/mapa-aws/ y mira qué región te responde más rápido desde tu casa.
10. **Resuelve el caso.** Una tienda online de Colombia, con clientes en Colombia y Perú, que por contrato debe guardar los datos en Sudamérica. Llena esta tabla en tus notas:

| Criterio | us-east-1 | sa-east-1 |
|---|---|---|
| Latencia desde tu casa | | |
| Cumple que los datos estén en Sudamérica | | |
| Precio de t3.micro (del lab intermedio) | | |
| Zonas de disponibilidad | | |

    Escribe en una frase qué región eliges y por qué.

## Comprueba que funcionó
Tienes la tabla llena, sabes la diferencia entre nombre e ID de zona, y tu frase de decisión menciona al menos dos criterios. (La respuesta esperada es sa-east-1: el requisito legal pesa más que el precio.)

## Reto extra (opcional)
Con CloudShell, averigua si un servicio está en una región sin abrir la consola:
```bash
aws ssm get-parameters-by-path \
  --path /aws/service/global-infrastructure/services/bedrock/regions \
  --query "Parameters[].Value" --output text
```
¿Está Bedrock en São Paulo?

## Limpieza
No hay nada que borrar. Cierra CloudShell; no cobra.

## Así lo pregunta el examen

**1.** Una empresa debe cumplir una ley que exige guardar los datos de sus clientes dentro de su país. ¿Qué factor decide la región?
- A. El precio más bajo.
- B. La cantidad de zonas de disponibilidad.
- C. El cumplimiento normativo y la soberanía de datos. ✅
- D. La cercanía a la sede de AWS.

*Por qué:* cuando hay una exigencia legal, manda sobre todo lo demás. El precio y las AZs se comparan entre las regiones que ya cumplen la ley.

**2.** ¿Qué es una zona de disponibilidad?
- A. Una ciudad donde AWS tiene oficinas.
- B. Uno o más centros de datos con energía, red y conectividad propias dentro de una región. ✅
- C. Un punto de presencia de CloudFront.
- D. Una región de respaldo en otro continente.

*Por qué:* las AZs son centros de datos separados dentro de una región, para que una falla en uno no tumbe a los demás. Los puntos de presencia son de la red de borde y las regiones de respaldo son otra cosa.
