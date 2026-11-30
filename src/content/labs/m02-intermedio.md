---
modulo: 2
nivel: intermedio
titulo: "Planos que se construyen solos: tu primera pila de CloudFormation"
servicios: [AWS CloudFormation, Amazon S3]
dominio_examen: "3 Tecnología y servicios en la nube (infraestructura como código) y 1 Conceptos de la nube"
tiempo: "40 min"
costo: "0 USD (CloudFormation no cobra y el bucket queda vacío)"
olvidado_un_mes: "Menos de 0,01 USD (un bucket vacío y la plantilla de pocos KB)"
creditos: ""
verificado: "2026-11-10 contra la documentación de AWS; falta recorrer las pantallas y probar la plantilla"
beta: true
---
**La misión:** crear un bucket de S3 desde un archivo de texto, cambiarlo sin tocar la consola, descubrir a alguien que lo modificó a mano y borrarlo todo con un clic.

## Para qué te sirve
Hacer clics sirve una vez. Cuando tienes que armar lo mismo en desarrollo, en pruebas y en producción, los clics se equivocan. Con infraestructura como código el plano queda escrito, se repite igual y se borra completo. En el examen, CloudFormation es la respuesta cada vez que dicen "repetible", "plantilla" o "desplegar de forma consistente".

## Antes de empezar
- Tu cuenta del módulo 1, con tu usuario IAM, en us-east-1.
- Un editor de texto (Bloc de notas, TextEdit en modo texto plano o VS Code).
- Costo: 0 USD. CloudFormation no cobra por los recursos de AWS que maneja; solo pagas lo que crea, y un bucket vacío no cuesta.

## Paso a paso

**Escribir el plano**

1. **Crea un archivo `bucket.yaml`** y copia esto, respetando los espacios:
   ```yaml
   AWSTemplateFormatVersion: "2010-09-09"
   Description: Lab DiveLearn M2, un bucket privado con versiones

   Parameters:
     Ambiente:
       Type: String
       AllowedValues: [dev, prod]
       Default: dev

   Resources:
     MiBucket:
       Type: AWS::S3::Bucket
       Properties:
         VersioningConfiguration:
           Status: Enabled
         PublicAccessBlockConfiguration:
           BlockPublicAcls: true
           BlockPublicPolicy: true
           IgnorePublicAcls: true
           RestrictPublicBuckets: true
         Tags:
           - Key: Ambiente
             Value: !Ref Ambiente
           - Key: Curso
             Value: navegando-en-aws

   Outputs:
     NombreDelBucket:
       Value: !Ref MiBucket
   ```
   > No le pusimos nombre al bucket. CloudFormation inventa uno único, así nunca choca con otro bucket del mundo.
2. **Lee el plano en voz alta.** Parámetros es lo que preguntas al crear. Recursos es lo que se construye. Salidas es lo que te devuelve al final.

**Construir la pila**

3. **Abre CloudFormation** → Crear pila → Con recursos nuevos (estándar).
4. **Elige una plantilla existente → Cargar un archivo de plantilla** y sube `bucket.yaml`. Siguiente.
   > CloudFormation guarda tu archivo en un bucket que crea en tu cuenta, con un nombre que empieza por `cf-templates-`. Lo vas a ver en S3; es normal.
5. **Nombre de la pila:** `lab-m2-bucket`. En Ambiente deja `dev`. Siguiente, deja las opciones como están, siguiente y envía.
6. **Mira la pestaña Eventos.** Verás `CREATE_IN_PROGRESS` y en menos de un minuto `CREATE_COMPLETE`.
7. **Abre la pestaña Salidas.** Ahí está el nombre del bucket. Búscalo en S3 y revisa sus propiedades: control de versiones habilitado y las dos etiquetas.

**Cambiar sin tocar el bucket**

8. **Actualiza la pila.** Selecciónala → Actualizar → actualización directa → usa la plantilla actual. En Ambiente cambia a `prod`. Siguiente hasta la revisión.
9. **Mira la vista previa de cambios antes de enviar.** Dice qué recurso cambia y si se reemplaza.
   > Cambiar una etiqueta solo modifica el bucket, no lo reemplaza. Si cambiaras algo que obliga a reemplazarlo, aquí lo verías antes de que pase. Es tu red de seguridad.
10. **Envía** y espera `UPDATE_COMPLETE`. En S3, la etiqueta Ambiente ya dice `prod`.

**Atrapar un cambio hecho a mano**

11. **Haz trampa a propósito.** En S3, abre tu bucket → Propiedades → Control de versiones del bucket → Editar → Suspender → Guardar.
12. **Detecta la desviación.** En CloudFormation, selecciona la pila → Acciones de la pila → Detectar desviación (Detect drift). Espera un minuto.
13. **Mira el resultado de la desviación.** La pila aparece como `DRIFTED` y el bucket muestra la diferencia: el plano dice `Enabled`, la realidad dice `Suspended`.
    > Así se descubre quién cambió algo por fuera del plano. Para arreglarlo, vuelve a habilitar las versiones en S3 y detecta otra vez: queda `IN_SYNC`.

## Comprueba que funcionó
- La pila `lab-m2-bucket` pasó por `CREATE_COMPLETE` y `UPDATE_COMPLETE`.
- El bucket tiene la etiqueta `Ambiente = prod`.
- Viste el estado `DRIFTED` y entendiste qué propiedad cambió.

## Reto extra (opcional)
Crea una segunda pila con la misma plantilla, llamada `lab-m2-bucket-dev`, con Ambiente `dev`. Mismo plano, dos buckets idénticos en dos minutos. Así se arman los ambientes en las empresas. Bórrala al terminar.

## Limpieza
1. Si subiste archivos al bucket, bórralos primero (en S3, con "Mostrar versiones" activado, porque tiene versiones). CloudFormation no puede borrar un bucket con contenido y la eliminación queda en `DELETE_FAILED`.
2. CloudFormation → selecciona `lab-m2-bucket` → Eliminar. Espera `DELETE_COMPLETE`. Si hiciste el reto, borra también `lab-m2-bucket-dev`.
3. En S3 comprueba que tu bucket ya no está.
4. El bucket `cf-templates-...` guarda tus plantillas y pesa unos pocos KB. Puedes dejarlo para el lab avanzado o vaciarlo y borrarlo.

## Así lo pregunta el examen

**1.** Una empresa necesita desplegar la misma infraestructura en varias regiones, de forma repetible y sin errores manuales. ¿Qué servicio debe usar?
- A. AWS CloudFormation ✅
- B. AWS Config
- C. AWS Systems Manager
- D. AWS Trusted Advisor

*Por qué:* CloudFormation crea recursos a partir de una plantilla, así que el mismo plano se repite igual en cualquier región o cuenta. Config registra y evalúa la configuración pero no la crea, Systems Manager opera servidores que ya existen y Trusted Advisor da recomendaciones.

**2.** ¿Cuál es un beneficio de la infraestructura como código?
- A. Elimina el costo de los recursos creados.
- B. Permite versionar y reutilizar la infraestructura como si fuera software. ✅
- C. Hace que los recursos sean siempre de alta disponibilidad.
- D. Reemplaza la necesidad de usar IAM.

*Por qué:* la plantilla es un archivo que se guarda en control de versiones, se revisa y se reutiliza. Los recursos se siguen pagando, la alta disponibilidad depende de cómo diseñes la plantilla, e IAM sigue controlando quién puede crear qué.
