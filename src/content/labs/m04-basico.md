---
modulo: 4
nivel: basico
titulo: "Tu bodega sin fondo: guarda, comparte y recupera archivos en S3"
servicios: [Amazon S3]
dominio_examen: "3 Tecnología y servicios en la nube (almacenamiento) y 2 Seguridad y cumplimiento (acceso público, cifrado)"
tiempo: "35 min"
costo: "Menos de 0,01 USD"
olvidado_un_mes: "Menos de 0,01 USD (unas fotos en S3 Standard cuestan fracciones de centavo)"
creditos: ""
verificado: "2026-11-10 contra la documentación de AWS; falta recorrer las pantallas"
beta: true
---
**La misión:** guardar una foto en la nube, compartirla con alguien por 10 minutos sin volverla pública, y recuperarla después de "borrarla sin querer".

## Para qué te sirve
S3 es donde terminan los respaldos, las fotos de una app, los logs y hasta páginas web completas. Lo que más se equivoca la gente es el acceso público: aquí aprendes a compartir sin abrir la bodega. En el examen salen el versionamiento, las URL prefirmadas y el bloqueo de acceso público.

## Antes de empezar
- Tu cuenta, en us-east-1, con tu usuario IAM.
- Dos fotos cualquiera de tu computador. Renombra las dos como `mapa.jpg` y guárdalas en carpetas distintas.
- Costo: menos de un centavo.

## Paso a paso

**Crear la bodega**

1. **Abre S3 → Crear bucket.** Tipo: uso general.
2. **Nombre:** `navegante-tunombre-1234` (con números tuyos). Solo minúsculas, números y guiones.
   > Si la consola te deja elegir espacio de nombres, usa el global, el clásico: ahí el nombre tiene que ser único en todo el mundo, no solo en tu cuenta. Por eso `fotos` ya está tomado hace años.
3. **Propiedad de objetos:** ACL deshabilitadas (la recomendada).
4. **Bloquear todo el acceso público:** déjalo marcado. Es el valor por defecto y así se queda.
5. **Control de versiones del bucket:** Habilitar.
6. **Cifrado predeterminado:** deja el que viene (SSE-S3). Desde 2023 todo lo que subes a S3 se cifra solo.
7. **Crear bucket.**

**Guardar y compartir**

8. **Sube la primera foto.** Entra al bucket → Cargar → Agregar archivos → la primera `mapa.jpg` → Cargar.
9. **Intenta abrirla como un extraño.** Haz clic en `mapa.jpg`, copia la URL del objeto y pégala en una ventana de incógnito.
   > Sale un texto con `AccessDenied`. Bien: tu bodega es privada, aunque tenga una dirección en internet.
10. **Compártela por 10 minutos.** Selecciona `mapa.jpg` → Acciones de objeto → Compartir con una URL prefirmada → 10 minutos → Crear. El enlace se copia solo.
11. **Ábrelo en incógnito.** Ahora sí ves la foto. Pasados los 10 minutos, el mismo enlace da error.
    > Una URL prefirmada lleva una firma con tus permisos y una fecha de vencimiento. Desde la consola dura como máximo 12 horas.

**El seguro contra errores**

12. **Sube la segunda foto con el mismo nombre.** Cargar → la otra `mapa.jpg`. En la lista sigue habiendo un solo archivo.
13. **Activa "Mostrar versiones"** (el interruptor arriba de la lista). Aparecen dos `mapa.jpg`, cada una con su ID de versión. La vieja no se perdió.
14. **Bórrala "sin querer".** Apaga Mostrar versiones, selecciona `mapa.jpg` → Eliminar → confirma. La lista queda vacía.
15. **Recupérala.** Enciende Mostrar versiones. Ves tus dos versiones y encima un **marcador de eliminación**. Selecciona solo el marcador → Eliminar → escribe `eliminar de forma permanente`. Apaga Mostrar versiones: `mapa.jpg` volvió.
    > Con versionamiento, borrar no destruye: solo pone un marcador encima. Por eso se usa para protegerse de borrados accidentales.

## Comprueba que funcionó
- La URL del objeto da `AccessDenied` y la prefirmada muestra la foto.
- Con Mostrar versiones ves dos versiones de `mapa.jpg`.
- Recuperaste el archivo borrando el marcador de eliminación.
- En la pestaña Permisos, el bloqueo de acceso público sigue Activado.

## Reto extra (opcional)
Restaura la primera foto como versión actual sin volver a subirla desde tu computador. Pista: piensa qué pasa si borras la versión más nueva.

## Limpieza
1. **Vacía el bucket.** En la lista de buckets selecciona el tuyo → Vaciar → escribe `eliminar de forma permanente`. Esto borra todas las versiones y marcadores, no solo lo que se ve.
2. **Elimina el bucket.** Selecciónalo → Eliminar → escribe su nombre.
3. **Verifica:** tu bucket ya no aparece en la lista.

Si vas a hacer el lab avanzado de este módulo, puedes saltarte la limpieza y usar otro bucket allá; este no cobra casi nada.

## Así lo pregunta el examen

**1.** Una empresa quiere protegerse de que alguien borre o sobrescriba por error archivos importantes en Amazon S3. ¿Qué función debe activar?
- A. S3 Transfer Acceleration
- B. Versionamiento de S3 ✅
- C. Alojamiento de sitio web estático
- D. Clase de almacenamiento S3 One Zone-IA

*Por qué:* el versionamiento guarda cada versión de un objeto y convierte los borrados en marcadores que se pueden quitar. Transfer Acceleration acelera las subidas desde lejos, el sitio estático sirve páginas web, y One Zone-IA es una clase más barata que guarda en una sola zona, o sea, protege menos.

**2.** Un usuario necesita darle a un cliente acceso temporal a un archivo privado en S3, sin hacer público el bucket. ¿Qué debe usar?
- A. Una URL prefirmada. ✅
- B. Desactivar el bloqueo de acceso público.
- C. Una política de bucket que permita acceso a todos.
- D. Copiar el archivo a una instancia EC2 con IP pública.

*Por qué:* la URL prefirmada da acceso a un solo objeto por un tiempo limitado y el bucket sigue privado. B y C abren el bucket a cualquiera, y D agrega un servidor que no hace falta y que también queda expuesto.
