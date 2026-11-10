---
modulo: 5
nivel: avanzado
titulo: "El bote rápido: una página web sin servidores con Lambda"
servicios: [AWS Lambda, Amazon CloudWatch, AWS IAM]
dominio_examen: "3 Tecnología y servicios en la nube (cómputo sin servidor)"
tiempo: "40 min"
costo: "0 USD (dentro del millón de solicitudes gratis al mes de Lambda)"
olvidado_un_mes: "~0 USD, salvo que alguien encuentre la URL y la llame millones de veces"
creditos: "AWS Lambda con function URL (+20 USD)"
verificado: "2026-11-10 contra la documentación de AWS; falta recorrer las pantallas"
beta: true
---
**La misión:** publicar una página web que vive en una función Lambda, con su propia dirección https, sin prender ni un solo servidor.

## Para qué te sirve
En el lab básico tú elegiste el sistema operativo, el tamaño y lo prendiste y apagaste. Aquí solo subes código: AWS lo corre cuando alguien lo llama y cobra por milisegundo. Es la idea de "sin servidor" (serverless), y en el examen es la respuesta cada vez que dicen "ejecutar código sin aprovisionar ni administrar servidores".

## Antes de empezar
- Tu cuenta en us-east-1, entrando con tu usuario IAM.
- No necesitas saber Python: el código va completo.
- Costo: 0 USD. Lambda regala un millón de solicitudes al mes, siempre. Al final AWS te da 20 USD por la actividad de Lambda.

## Paso a paso

**La función**

1. **Empieza desde el recuadro Explora AWS** de la página de inicio y elige la actividad de crear una aplicación web con Lambda. Así te cuenta para los créditos.
   > Si no ves el recuadro, entra a Lambda → Crear una función. El lab funciona igual, pero no hay garantía de que sume los 20 USD.
2. **Crear desde cero.** Nombre: `faro-divelearn`. Tiempo de ejecución: Python (la versión 3 más nueva que aparezca). Arquitectura: arm64.
   > arm64 usa procesadores Graviton: más barato por milisegundo que x86.
3. **Permisos:** deja "Crear un nuevo rol con permisos básicos de Lambda". Ese rol solo deja escribir registros en CloudWatch, nada más. Mínimo privilegio.
4. **Crea la función.**

**El código**

5. **En la pestaña Código**, reemplaza todo el contenido de `lambda_function.py` por esto:
   ```python
   import html

   def lambda_handler(event, context):
       params = event.get("queryStringParameters") or {}
       nombre = html.escape(params.get("nombre", "navegante"))
       print(f"Visita de: {nombre}")
       pagina = f"""<!doctype html>
   <html lang="es"><meta charset="utf-8">
   <title>Faro DiveLearn</title>
   <body style="font-family:sans-serif;text-align:center;padding:3rem">
   <h1>Hola, {nombre}</h1>
   <p>Esta página la sirvió una función Lambda. No hay ningún servidor prendido esperándote.</p>
   </body></html>"""
       return {
           "statusCode": 200,
           "headers": {"Content-Type": "text/html; charset=utf-8"},
           "body": pagina,
       }
   ```
   > `html.escape` evita que alguien meta código en tu página escribiéndolo en la URL. Es un hábito de seguridad básico.
6. **Haz clic en Deploy (Implementar).** Hasta que no lo hagas, Lambda sigue corriendo el código viejo.

**La dirección web**

7. **Pestaña Configuración → URL de la función → Crear URL de función.**
8. **Tipo de autenticación: NONE.** Cualquiera con la URL puede abrirla. La consola agrega sola el permiso público a la política de la función.
   > Con AWS_IAM, solo quien tenga permisos de IAM y firme la solicitud puede llamarla. Para una página pública se usa NONE; para algo interno, AWS_IAM.
9. **Guarda** y copia la URL. Termina en `.lambda-url.us-east-1.on.aws/`.

**La prueba**

10. **Ábrela en el navegador.** Debe decir "Hola, navegante".
11. **Agrega tu nombre** al final: `?nombre=Ana`. Ábrela también desde el celular.
12. **Mira los registros.** Pestaña Monitorear → Ver registros de CloudWatch → el flujo de registros más reciente.
    > Ves tus `print` ("Visita de: Ana") y una línea REPORT con la duración en milisegundos, la memoria usada y, en la primera llamada, el Init Duration: eso es el arranque en frío.
13. **Compara con EC2.** En la línea REPORT, anota la duración facturada. Esa es toda la computación que pagaste por esa visita. En el lab básico pagabas cada hora, hubiera visitas o no.

## Comprueba que funcionó
- La URL abre tu página con https y saluda con el nombre que le pases.
- En CloudWatch ves una línea "Visita de:" por cada vez que la abriste.
- Después de la limpieza, en Billing and Cost Management → Créditos aparecen 20 USD más (pueden tardar).

## Reto extra (opcional)
Cambia el tipo de autenticación de la URL a AWS_IAM y vuelve a abrirla en el navegador. ¿Qué error sale y por qué? Vuelve a NONE si quieres seguir mostrándola.

## Limpieza
1. **Borra la función** `faro-divelearn` (Acciones → Eliminar). La URL desaparece con ella.
2. **Borra el grupo de registros.** CloudWatch → Grupos de registros → `/aws/lambda/faro-divelearn` → Eliminar. Los registros no se borran solos con la función.
3. **Borra el rol.** IAM → Roles → busca `faro-divelearn-role-` → Eliminar. No cobra, pero un rol huérfano es una puerta que nadie vigila.
4. **Comprueba** que la URL ya no abre nada.

## Así lo pregunta el examen

**1.** Una empresa quiere ejecutar código cuando llega una solicitud web, sin aprovisionar ni administrar servidores, y pagar solo por el tiempo de ejecución. ¿Qué servicio cumple?
- A. Amazon EC2
- B. AWS Lambda ✅
- C. Amazon Lightsail
- D. AWS Elastic Beanstalk

*Por qué:* Lambda corre código por eventos y cobra por solicitud y por milisegundo. EC2 y Lightsail son servidores que pagas mientras estén prendidos, y Elastic Beanstalk despliega tu app pero sobre instancias EC2 que siguen existiendo.

**2.** Un proceso nocturno de una empresa tarda unas 3 horas en terminar. ¿Por qué AWS Lambda NO es la mejor opción para ejecutarlo tal como está?
- A. Lambda solo admite Python.
- B. Una ejecución de Lambda puede durar como máximo 15 minutos. ✅
- C. Lambda no puede ejecutarse de noche.
- D. Lambda no se integra con otros servicios de AWS.

*Por qué:* el límite de tiempo de una invocación es de 15 minutos; para algo de horas sirve EC2, AWS Batch o contenedores, o partir el trabajo en pasos. A es falso (Node.js, Java, .NET, Go y más), C no existe como restricción y D es al revés: Lambda se integra con decenas de servicios.
