---
modulo: 6
nivel: intermedio
titulo: "El archivador mágico: una tabla NoSQL en DynamoDB"
servicios: [Amazon DynamoDB]
dominio_examen: "3 Tecnología y servicios en la nube (bases de datos)"
tiempo: "35 min"
costo: "0 USD (centavos como mucho)"
olvidado_un_mes: "~0 USD (una tabla pequeña casi no cobra, igual bórrala)"
creditos: ""
verificado: "2026-11-10 contra la documentación de AWS; falta recorrer las pantallas"
beta: true
---
**La misión:** crear una bitácora de viajes en DynamoDB, guardar registros que no se parecen entre sí y encontrarlos rápido sin escribir SQL.

## Para qué te sirve
No todos los datos caben en tablas con columnas fijas. Un carrito de compras, el progreso de un juego o los eventos de una app cambian de forma todo el tiempo y necesitan respuestas en milisegundos con millones de usuarios. Para eso existe DynamoDB. En el examen es la respuesta a "NoSQL, clave-valor, sin servidores, cualquier escala", y lo comparan siempre con RDS.

## Antes de empezar
- Tu cuenta en us-east-1, entrando con tu usuario IAM.
- No necesitas el lab básico: DynamoDB no usa VPC ni grupos de seguridad, se controla con IAM.
- Costo: 0 USD o centavos. No hay ninguna instancia que se quede prendida.

## Paso a paso

**La tabla**

1. **Abre DynamoDB → Tablas → Crear tabla.**
2. **Nombre:** `Bitacora`.
3. **Clave de partición:** `barco`, tipo Cadena.
4. **Clave de ordenación:** `fecha`, tipo Cadena.
   > Juntas forman la clave principal: cada registro es un barco en una fecha. La de partición decide dónde se guarda el dato; la de ordenación ordena los registros de un mismo barco.
5. **Configuración de la tabla:** deja la predeterminada y crea la tabla.
   > Fíjate en el modo de capacidad: bajo demanda. Pagas por cada lectura y escritura, sin reservar nada. Nunca elegiste servidor, tamaño ni sistema operativo.
6. **Espera unos segundos** a que diga Activa. Compáralo con los 15 minutos de RDS.

**Los registros**

7. **Abre la tabla → Explorar elementos de la tabla → Crear elemento.** Cambia a la vista JSON y desactiva la opción de JSON de DynamoDB si aparece, para escribir JSON normal. Pega:
   ```json
   {
     "barco": "Caracola",
     "fecha": "2026-11-01",
     "puerto": "Cartagena",
     "tripulantes": 4
   }
   ```
8. **Crea un segundo elemento,** del mismo barco pero con datos distintos:
   ```json
   {
     "barco": "Caracola",
     "fecha": "2026-11-05",
     "puerto": "Santa Marta",
     "clima": "tormenta",
     "incidentes": ["vela rota", "radio sin señal"]
   }
   ```
   > No tiene `tripulantes` y trae dos atributos nuevos. En una tabla SQL tendrías que cambiar el esquema; aquí no.
9. **Crea un tercero** de otro barco:
   ```json
   {
     "barco": "Albatros",
     "fecha": "2026-11-03",
     "puerto": "Valparaíso",
     "tripulantes": 6
   }
   ```
10. **Intenta repetir una clave.** Crea un elemento con `"barco": "Albatros"` y `"fecha": "2026-11-03"` y otro puerto. Mira qué pasa con el original.
    > Se reemplaza. La clave principal es única: mismo barco y misma fecha es el mismo registro.

**Encontrar rápido**

11. **Consulta (Query).** En Explorar elementos elige Consulta, clave de partición `Caracola` y ejecuta.
    > Te trae solo los registros de Caracola, ordenados por fecha. Una consulta va directo a la partición: es rápida y barata aunque la tabla tenga millones de registros.
12. **Agrega una condición a la clave de ordenación:** `fecha` mayor que `2026-11-02`. Ahora solo sale el viaje del 5.
13. **Examen (Scan).** Cambia a Examinar, agrega un filtro `puerto` igual a `Valparaíso` y ejecuta.
    > También funciona, pero un Scan lee la tabla completa y después filtra. Con 3 registros no importa; con millones, te cobra todas esas lecturas. Regla práctica: diseña la clave para poder usar Query.

## Comprueba que funcionó
- La tabla `Bitacora` tiene 3 elementos, con atributos distintos entre sí.
- La consulta por `Caracola` devuelve 2 registros ordenados por fecha.
- Sabes explicar en una frase por qué Query es mejor que Scan.

## Reto extra (opcional)
Activa el tiempo de vida (TTL) de la tabla con un atributo `expira`. Crea un elemento con `expira` en formato de época Unix (segundos) de hace un día y vuelve en un rato a ver si desapareció. Pista: el borrado no es instantáneo, puede tardar.

## Limpieza
1. **Borra la tabla:** Tablas → selecciona `Bitacora` → Eliminar. Si te ofrece crear una copia de seguridad antes de borrar, no la marques. Escribe la confirmación que te pida.
2. **Revisa Copias de seguridad** en el menú de DynamoDB: no debe quedar ninguna de `Bitacora`.
3. **Comprueba** que la lista de tablas no muestra `Bitacora`.

## Así lo pregunta el examen

**1.** Una aplicación móvil necesita una base de datos NoSQL de clave-valor que responda en milisegundos con cualquier cantidad de usuarios y sin administrar servidores. ¿Qué servicio debe usar?
- A. Amazon RDS
- B. Amazon Redshift
- C. Amazon DynamoDB ✅
- D. Amazon ElastiCache

*Por qué:* DynamoDB es NoSQL de clave-valor y documentos, sin servidores y con latencia de milisegundos a cualquier escala. RDS es relacional, Redshift es un almacén de datos para análisis y ElastiCache es una caché en memoria, no la base principal.

**2.** Una empresa necesita hacer consultas SQL complejas que unen (JOIN) las tablas de clientes, pedidos y facturas, con transacciones y un esquema fijo. ¿Qué servicio es el más adecuado?
- A. Amazon DynamoDB
- B. Amazon Aurora ✅
- C. Amazon S3
- D. Amazon Neptune

*Por qué:* Aurora es una base relacional administrada, hecha para SQL, JOIN y esquemas fijos. DynamoDB no hace JOIN y está pensado para accesos por clave, S3 guarda objetos y Neptune es una base de grafos para relaciones del tipo "amigos de amigos".
