---
modulo: 4
nivel: avanzado
titulo: "El contramaestre automático: ciclo de vida y clases de S3"
servicios: [Amazon S3, S3 Lifecycle, AWS CloudShell]
dominio_examen: "3 Tecnología y servicios en la nube (clases de almacenamiento) y 4 Facturación (optimización de costos)"
tiempo: "45 min"
costo: "Menos de 0,01 USD"
olvidado_un_mes: "Menos de 0,05 USD"
creditos: ""
verificado: "2026-11-10 contra la documentación de AWS; falta recorrer las pantallas y probar los comandos en CloudShell"
beta: true
---
**La misión:** dejar programada una regla que mueve tus archivos viejos a almacenamiento más barato y los borra cuando ya no sirven, sin que tengas que acordarte.

## Para qué te sirve
En las empresas los logs y respaldos crecen todos los días y casi nadie los vuelve a abrir. Pagar por ellos como si fueran nuevos es tirar plata. En el examen hay varias preguntas de "qué clase de S3 conviene" y "cómo bajar el costo de datos que envejecen", y la respuesta suele ser una clase de almacenamiento o una regla de ciclo de vida.

## Antes de empezar
- Tu cuenta en us-east-1.
- Una foto o PDF de **más de 128 KB** (las reglas de ciclo de vida no mueven archivos más pequeños, por defecto).
- Costo: menos de un centavo.
- S3 Glacier Deep Archive no está disponible en el plan Free. Aquí usamos las otras clases; Deep Archive igual entra en el examen y te lo explico al final.

## Paso a paso

**La bodega**

1. **Crea un bucket nuevo:** `navegante-ciclo-tunombre-1234`, con el bloqueo de acceso público marcado y el control de versiones **habilitado**.
2. **Crea la carpeta `logs/`** (Crear carpeta) y sube adentro tu archivo grande.
3. **Sube el mismo archivo otra vez,** ahora en la raíz del bucket, pero antes de cargar abre Propiedades y en Clase de almacenamiento elige **Estándar - Acceso poco frecuente** (Standard-IA).
4. **Mira la columna Clase de almacenamiento** en la lista. El de `logs/` dice Estándar; el de la raíz, Estándar - Acceso poco frecuente.
   > Standard-IA es más barata por GB guardado, pero cobra por cada GB que lees y te cobra mínimo 30 días aunque lo borres antes. Sirve para lo que guardas mucho y lees poco.

**La regla del contramaestre**

5. **Pestaña Administración → Crear regla de ciclo de vida.**
   - Nombre: `logs-a-frio`.
   - Alcance: limitar con filtros → prefijo `logs/`.
6. **Marca estas acciones:**
   - Mover las versiones actuales entre clases de almacenamiento:
     - a Estándar - Acceso poco frecuente a los **30 días**,
     - a Glacier Flexible Retrieval a los **90 días**.
   - Hacer que venzan las versiones actuales: a los **365 días**.
   - Eliminar permanentemente las versiones no actuales: **30 días** después de que dejan de ser actuales.
   - Eliminar cargas multiparte incompletas: a los **7 días**.
   > 30 días es el mínimo para pasar a Standard-IA. La consola no te deja poner menos.
7. **Revisa la línea de tiempo** que dibuja la consola abajo: día 0 Estándar, día 30 IA, día 90 Glacier, día 365 vence. Si se ve así, Crear regla.
   > Como el bucket tiene versiones, "vencer" no borra de una: pone un marcador de eliminación y el archivo pasa a versión no actual. La otra acción lo borra de verdad 30 días después.

**Leerla como lo hace un script**

8. **Abre CloudShell** (ícono de terminal arriba) y mira tu regla:
   ```bash
   aws s3api get-bucket-lifecycle-configuration --bucket navegante-ciclo-tunombre-1234
   ```
9. **Lista tus archivos con su clase:**
   ```bash
   aws s3api list-objects-v2 --bucket navegante-ciclo-tunombre-1234 \
     --query "Contents[].[Key,StorageClass,Size]" --output table
   ```
   > Las reglas corren una vez al día y cuentan desde la fecha de creación del objeto. No vas a ver nada moverse hoy: lo que comprobaste es que la regla quedó bien escrita.

## Comprueba que funcionó
- En Administración aparece `logs-a-frio` en estado Habilitado.
- El JSON del paso 8 muestra el prefijo `logs/`, las transiciones `STANDARD_IA` (30) y `GLACIER` (90) y la expiración a 365 días.
- La tabla del paso 9 muestra un objeto `STANDARD` y otro `STANDARD_IA`.

## Reto extra (opcional)
Sube un archivo directamente en la clase Glacier Flexible Retrieval y trata de descargarlo. ¿Qué te pide la consola? Investiga qué tipo de restauración es gratis en esa clase y cuánto tarda. No hace falta esperar a que termine.

## Limpieza
1. **Vacía el bucket** (selecciónalo → Vaciar → `eliminar de forma permanente`). Borra todas las versiones, incluidas las de clases frías.
   > Como Standard-IA cobra mínimo 30 días y Glacier 90, borrar antes genera un cargo por eliminación temprana. Con un archivo de pocos MB son fracciones de centavo.
2. **Elimina el bucket** escribiendo su nombre. La regla de ciclo de vida se va con él.
3. **Verifica:** el bucket ya no aparece en la lista. Si también te queda el del lab básico, bórralo igual.

**La escalera de clases, para el examen**

| Clase | Para qué | Lectura |
|---|---|---|
| S3 Standard | Datos que se usan seguido | Milisegundos |
| S3 Intelligent-Tiering | No sabes cómo se va a usar; S3 mueve solo | Milisegundos |
| S3 Standard-IA | Se lee poco, pero rápido cuando se lee | Milisegundos |
| S3 One Zone-IA | Como IA, en una sola zona, para datos que puedes recrear | Milisegundos |
| S3 Glacier Instant Retrieval | Archivo que se lee una vez por trimestre | Milisegundos |
| S3 Glacier Flexible Retrieval | Archivo; esperar minutos u horas está bien | Minutos a horas |
| S3 Glacier Deep Archive | Lo más barato, por años (cumplimiento) | Hasta 12 horas o más |

## Así lo pregunta el examen

**1.** Una empresa genera reportes que se consultan mucho durante 30 días y después casi nunca, pero cuando alguien los pide deben estar disponibles en milisegundos. ¿Cuál es la forma MÁS económica de manejarlos?
- A. Dejarlos siempre en S3 Standard.
- B. Una regla de ciclo de vida que los pase a S3 Standard-IA a los 30 días. ✅
- C. Una regla de ciclo de vida que los pase a S3 Glacier Deep Archive a los 30 días.
- D. Guardarlos en un volumen de Amazon EBS.

*Por qué:* Standard-IA cuesta menos por GB y sigue respondiendo en milisegundos. A funciona pero paga de más, C es más barata pero tarda horas en devolver los datos, y EBS es almacenamiento en bloque para instancias, más caro y no pensado para archivo.

**2.** Una empresa guarda datos en S3 y no sabe con qué frecuencia se van a consultar; el patrón cambia mes a mes. Quiere optimizar costos sin administrar reglas. ¿Qué clase debe usar?
- A. S3 Standard
- B. S3 One Zone-IA
- C. S3 Intelligent-Tiering ✅
- D. S3 Glacier Flexible Retrieval

*Por qué:* Intelligent-Tiering mueve cada objeto entre niveles de acceso según su uso real, sin reglas y sin cobrar por leer, a cambio de una tarifa pequeña de monitoreo por objeto. Standard no optimiza, One Zone-IA sirve si sabes que el acceso es poco frecuente y aceptas una sola zona, y Glacier Flexible Retrieval obliga a esperar para leer.
