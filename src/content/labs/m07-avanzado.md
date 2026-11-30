---
modulo: 7
nivel: avanzado
titulo: "La caja negra del barco: quién hizo qué con CloudTrail"
servicios: [AWS CloudTrail, Amazon S3, AWS CloudShell]
dominio_examen: "2 Seguridad y cumplimiento (auditoría y registro de actividad)"
tiempo: "45 min"
costo: "0 USD (el primer trail de eventos de administración no cobra; S3 son centavos)"
olvidado_un_mes: "centavos al mes por los archivos en S3"
creditos: ""
verificado: "2026-11-10 contra la documentación de AWS; falta recorrer las pantallas"
beta: true
---
**La misión:** encontrar en el registro de AWS lo que hizo el usuario `auditora` del lab básico, incluido lo que intentó y no pudo, y dejar la cuenta guardando ese registro más allá de 90 días.

## Para qué te sirve
Cuando algo cambia en una cuenta y nadie sabe quién fue, la respuesta está en CloudTrail. En el examen es fijo: "¿quién borró esto?", "¿desde qué IP?", "¿qué servicio guarda las llamadas a la API?". Y lo van a mezclar con CloudWatch y Config para confundirte.

## Antes de empezar
- Haber hecho el lab básico del módulo 7 hace menos de 90 días (aunque hayas borrado a `auditora`).
- Tu usuario admin, en us-east-1.
- Costo: 0 USD si es tu primer trail. Tiempo: 45 minutos.

## Paso a paso

**El historial que ya existe (gratis)**

1. **Abre CloudTrail → Historial de eventos.** No tuviste que activar nada: AWS guarda 90 días de eventos de administración en cada región, sin costo.
2. **Filtra por nombre de usuario:** `auditora`. Vas a ver su inicio de sesión, el cambio de contraseña y lo que miró.
   > El evento `ConsoleLogin` a veces queda registrado en otra región. Si no lo ves en us-east-1, no te preocupes y sigue.
3. **Busca el intento fallido.** Filtra por nombre de evento `CreateBucket`. Abre el evento y mira el JSON.
4. **Lee el JSON como detective.** Busca estos campos:
   - `userIdentity`: quién (tipo de identidad y nombre).
   - `eventTime`: cuándo, en hora UTC.
   - `sourceIPAddress`: desde dónde.
   - `eventName` y `eventSource`: qué acción y en qué servicio.
   - `errorCode`: `AccessDenied`. CloudTrail también guarda lo que falla.
5. **Ahora busca lo tuyo.** Filtra por nombre de evento `DeleteUser`. Vas a ver cuando borraste a `auditora`, con tu usuario admin como autor.

**Lo mismo desde la terminal**

6. **Abre CloudShell** y busca los últimos eventos de creación de usuarios:
   ```bash
   aws cloudtrail lookup-events \
     --lookup-attributes AttributeKey=EventName,AttributeValue=CreateUser \
     --max-results 5 \
     --query "Events[].[EventTime,Username,EventName]" --output table
   ```

**Guardarlo más de 90 días: tu primer trail**

7. **CloudTrail → Trails → Crear trail.** Nombre: `rastro-cuenta`.
8. **Almacenamiento:** crea un bucket nuevo (el asistente le pone un nombre; déjalo).
9. **Desactiva el cifrado SSE-KMS de los archivos de registro.** Viene activado por defecto y crea una llave de KMS que cobra cerca de 1 USD al mes. Sin ella, los archivos igual quedan cifrados con SSE-S3, que es gratis.
   > En una empresa sí se deja KMS. Aquí lo quitamos para que tus créditos no se vayan en una llave.
10. **Deja activada la validación de archivos de registro.** Sirve para probar que nadie modificó los registros después.
11. **No conectes CloudWatch Logs.** Siguiente.
12. **Tipo de eventos: solo eventos de administración**, lectura y escritura. No marques eventos de datos ni Insights: esos cobran siempre.
13. **Crea el trail.** El trail queda para todas las regiones.
    > Solo la primera copia de los eventos de administración es gratis. Si ya tenías otro trail que guarda eventos de administración, este segundo cobra. Revisa la lista de trails antes.
14. **Genera actividad.** Crea un bucket de S3 cualquiera y bórralo.
15. **Espera unos minutos** (normalmente unos 5, a veces hasta 15) y abre el bucket del trail. Navega por `AWSLogs/` → tu número de cuenta → `CloudTrail/` → `us-east-1/` → año, mes y día. Descarga un archivo `.json.gz` y ábrelo. Busca tu `CreateBucket`.

## Comprueba que funcionó
- Encontraste el `CreateBucket` de `auditora` con `errorCode` `AccessDenied`.
- El trail `rastro-cuenta` aparece con estado de registro activo.
- En su bucket hay archivos de hoy con tus eventos adentro.

## Reto extra (opcional)
Llena esta tabla en tus notas con un ejemplo de cada uno, sacado de tu propia cuenta:

| Servicio | Responde a | Ejemplo en tu cuenta |
|---|---|---|
| CloudTrail | ¿Quién hizo qué y cuándo? | |
| CloudWatch | ¿Cómo está funcionando? (métricas, alarmas, logs) | |
| AWS Config | ¿Cómo estaba configurado el recurso y cumple las reglas? | |

## Limpieza
Tienes dos opciones:

- **Dejar el trail (recomendado).** Tener un trail es buena práctica de seguridad. Mientras sea tu único trail de eventos de administración, CloudTrail no cobra; solo pagas centavos de S3 por los archivos, que crecen poco a poco.
- **Borrarlo.** Primero borra el trail (CloudTrail → Trails). Después vacía su bucket y bórralo. En ese orden: si borras el bucket primero, el trail sigue intentando escribir.

Si dejaste el cifrado KMS por error, ve a KMS → Claves administradas por el cliente y programa la eliminación de esa llave (el mínimo de espera son 7 días).

Para comprobar: en CloudTrail → Trails no aparece `rastro-cuenta` (o aparece uno solo, si lo dejaste) y en KMS no hay llaves creadas por ti. El historial de eventos de 90 días sigue ahí siempre; ese no se borra ni cobra.

## Así lo pregunta el examen

**1.** Un recurso de producción fue eliminado y la empresa necesita saber qué usuario lo hizo y desde qué dirección IP. ¿Qué servicio debe consultar?
- A. Amazon CloudWatch
- B. AWS CloudTrail ✅
- C. AWS Config
- D. Amazon Inspector

*Por qué:* CloudTrail registra cada llamada a la API con quién, cuándo y desde qué IP. CloudWatch mide rendimiento y guarda logs de aplicaciones, Config registra cómo cambia la configuración de un recurso (no quién lo pidió como foco principal) e Inspector busca vulnerabilidades.

**2.** Una empresa quiere que la alerten cuando un grupo de seguridad quede abierto a todo internet en el puerto 22, y tener el historial de cómo fue cambiando esa configuración. ¿Qué servicio cumple MEJOR esto?
- A. AWS Config ✅
- B. AWS CloudTrail
- C. Amazon CloudWatch
- D. AWS Budgets

*Por qué:* Config evalúa los recursos contra reglas (como "SSH no abierto al mundo") y guarda el historial de su configuración. CloudTrail diría quién hizo el cambio, pero no evalúa si cumple una regla. CloudWatch es para métricas y alarmas de rendimiento, y Budgets para costos.
