---
modulo: 7
nivel: intermedio
titulo: "La llave de un solo cuarto: política a la medida, rol y simulador"
servicios: [AWS IAM, IAM Policy Simulator, Amazon S3]
dominio_examen: "2 Seguridad y cumplimiento (políticas, roles, mínimo privilegio)"
tiempo: "45 min"
costo: "0 USD (un archivo pequeño en S3 son centavos)"
olvidado_un_mes: "menos de 0,01 USD"
creditos: ""
verificado: "2026-11-10 contra la documentación de AWS; falta recorrer las pantallas"
beta: true
---
**La misión:** escribir una política que deja leer un solo bucket y nada más, ponérsela a un rol para Lambda y comprobar con el simulador de AWS qué puede y qué no, sin correr ni una línea de código.

## Para qué te sirve
Las políticas administradas por AWS son cómodas pero dan de más. En el trabajo vas a escribir las tuyas, y antes de dárselas a una aplicación conviene probarlas. Además, el examen siempre pregunta cuándo usar un rol en vez de un usuario.

## Antes de empezar
- Tu cuenta del módulo 1, con tu usuario IAM admin, en us-east-1.
- Costo: 0 USD. Tiempo: 45 minutos.

## Paso a paso

**El cuarto que vas a proteger**

1. **Crea un bucket en S3.** Nombre: `divelearn-lab-m7-` más tus iniciales y un número (los nombres son únicos en todo el mundo). Deja el bloqueo de acceso público activado.
2. **Sube un archivo** de texto cualquiera, por ejemplo `notas.txt`.
3. **Copia el ARN del bucket** (pestaña Propiedades). Se ve así: `arn:aws:s3:::divelearn-lab-m7-ab1`.

**La política a la medida**

4. **IAM → Políticas → Crear política.** Cambia al editor JSON y pega esto, con el nombre de tu bucket:
   ```json
   {
     "Version": "2012-10-17",
     "Statement": [
       {
         "Sid": "VerQueHayEnElBucket",
         "Effect": "Allow",
         "Action": "s3:ListBucket",
         "Resource": "arn:aws:s3:::divelearn-lab-m7-ab1"
       },
       {
         "Sid": "LeerArchivos",
         "Effect": "Allow",
         "Action": "s3:GetObject",
         "Resource": "arn:aws:s3:::divelearn-lab-m7-ab1/*"
       }
     ]
   }
   ```
   > Fíjate en los dos `Resource`. Listar es una acción sobre el bucket; leer es sobre los objetos, por eso el segundo termina en `/*`. Es el error más común al escribir políticas de S3.
5. **Nómbrala `LeerSoloBucketLab`** y créala.

**El rol**

6. **IAM → Roles → Crear rol.** Entidad de confianza: servicio de AWS. Caso de uso: Lambda.
7. **Adjunta `LeerSoloBucketLab`** y nada más. Nombre: `rol-lambda-lector-lab`.
8. **Abre el rol y mira la pestaña de relaciones de confianza.** Vas a ver `"Service": "lambda.amazonaws.com"`.
   > Un rol tiene dos partes: quién puede ponérselo (la relación de confianza) y qué puede hacer (las políticas de permisos). Un rol no tiene contraseña ni llaves fijas: quien lo asume recibe credenciales temporales.

**El simulador**

9. **Abre policysim.aws.amazon.com** con la sesión de tu usuario admin. A la izquierda elige Roles → `rol-lambda-lector-lab`.
10. **Elige el servicio Amazon S3** y marca cuatro acciones: `GetObject`, `ListBucket`, `PutObject` y `DeleteObject`.
11. **Pon el recurso.** Despliega cada acción y escribe el ARN que corresponda: para las de objeto, `arn:aws:s3:::TU-BUCKET/notas.txt`; para `ListBucket`, el ARN del bucket.
12. **Corre la simulación.**
    > `GetObject` y `ListBucket` dicen permitido. `PutObject` y `DeleteObject` dicen denegado (denegación implícita: nadie lo permitió).
13. **Cambia el recurso de `GetObject`** a otro bucket inventado, `arn:aws:s3:::otro-bucket/notas.txt`, y vuelve a simular. También queda denegado. Esa es la llave de un solo cuarto.

## Comprueba que funcionó
En el simulador tienes exactamente dos acciones permitidas, solo sobre tu bucket, y todo lo demás denegado. En el rol, la relación de confianza dice Lambda.

## Reto extra (opcional)
Agrega a la política un tercer bloque con `"Effect": "Deny"` para `s3:GetObject` sobre `TU-BUCKET/privado/*`. Simula `GetObject` sobre `privado/sueldos.txt`. Aunque otro bloque lo permite, gana la denegación explícita. Y si te animas: crea una función Lambda con este rol que lea `notas.txt`.

## Limpieza
1. IAM → Roles: borra `rol-lambda-lector-lab`.
2. IAM → Políticas (filtra por administradas por el cliente): borra `LeerSoloBucketLab`.
3. S3: vacía el bucket y luego bórralo.
4. Si hiciste la Lambda del reto, bórrala también.

Para comprobar: en S3 no aparece tu bucket y en IAM no quedan el rol ni la política. Nada de esto cobra por hora; el bucket con un archivo pequeño son fracciones de centavo.

## Así lo pregunta el examen

**1.** Una aplicación que corre en Amazon EC2 necesita leer archivos de un bucket de S3. ¿Cuál es la forma MÁS segura de darle acceso?
- A. Guardar las llaves de acceso de un usuario IAM en el código.
- B. Crear un rol de IAM con permisos sobre ese bucket y asignárselo a la instancia. ✅
- C. Hacer público el bucket.
- D. Usar las credenciales del usuario raíz en un archivo de configuración.

*Por qué:* el rol entrega credenciales temporales que AWS rota solas, sin guardar nada en el código. A y D dejan llaves fijas expuestas (y D es el raíz), y C abre los datos a todo internet.

**2.** Una política permite `s3:GetObject` en todo un bucket. Otra política adjunta a la misma identidad deniega `s3:GetObject` en la carpeta `privado/`. ¿Qué pasa al pedir un archivo de `privado/`?
- A. Se permite, porque el permiso es más amplio.
- B. Se permite, porque la primera política se evalúa primero.
- C. Se deniega, porque una denegación explícita siempre gana. ✅
- D. Da error, porque las políticas están en conflicto y AWS no sabe cuál aplicar.

*Por qué:* en IAM todo empieza denegado, un Allow abre y un Deny explícito cierra sin importar cuántos Allow haya. No importa el orden de las políticas ni cuál es más amplia, y AWS no da error por "conflicto": aplica esa regla.
