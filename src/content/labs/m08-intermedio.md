---
modulo: 8
nivel: intermedio
titulo: "Entra al servidor sin abrir la puerta: Systems Manager"
servicios: [AWS Systems Manager, Amazon EC2, AWS IAM]
dominio_examen: "3 Tecnología y servicios (administración de servidores) y 2 Seguridad (acceso sin puertos abiertos)"
tiempo: "45 min"
costo: "~0,02 USD por una hora de lab (Session Manager y Run Command no cobran)"
olvidado_un_mes: "~12 USD (t3.micro + IP pública + disco)"
creditos: ""
verificado: "2026-11-10 contra la documentación de AWS; falta recorrer las pantallas"
beta: true
---
**La misión:** prender un servidor que no tiene ni un puerto abierto ni llave SSH, entrar a su terminal desde el navegador y mandarle un comando sin tocarlo.

## Para qué te sirve
Abrir el puerto 22 a internet es de las primeras cosas que un atacante busca. Con Systems Manager administras tus servidores sin abrirlo y cada sesión queda registrada. En el examen aparece como la respuesta a "administrar o parchar muchas instancias" y "acceso seguro sin SSH".

## Antes de empezar
- Tu usuario admin, en us-east-1, con la VPC por defecto (la que trae la cuenta).
- Costo: unos 2 centavos si terminas la instancia en la hora. Si la olvidas, unos 12 USD al mes de créditos.
- El rol del lab intermedio del módulo 7 era para Lambda. Aquí haces uno para EC2.

## Paso a paso

**El rol que deja entrar a Systems Manager**

1. **IAM → Roles → Crear rol.** Entidad de confianza: servicio de AWS. Caso de uso: EC2.
2. **Adjunta la política `AmazonSSMManagedInstanceCore`.** Es la mínima que necesita el agente para hablar con Systems Manager.
3. **Nombre: `rol-ec2-ssm`.** Crea el rol.

**El servidor sin puertas**

4. **EC2 → Lanzar instancia.** Nombre: `lab-m8-ssm`.
5. **Imagen: Amazon Linux 2023.** Ya trae instalado el agente de Systems Manager.
6. **Tipo: `t3.micro`.**
7. **Par de claves: continuar sin un par de claves.** No lo vas a necesitar.
8. **Red:** VPC por defecto, con IP pública activada (el agente necesita salir a internet para hablar con AWS).
9. **Grupo de seguridad:** crea uno nuevo, `sin-entrada`, y **borra la regla de SSH** que el asistente pone sola. Debe quedar sin ninguna regla de entrada.
   > Las reglas de salida se quedan como vienen. El agente es el que llama a AWS, nadie entra al servidor desde afuera.
10. **Detalles avanzados → Perfil de instancia de IAM:** elige `rol-ec2-ssm`. Lanza la instancia.

**Entrar sin SSH**

11. **Espera 3 a 5 minutos** y abre Systems Manager → Fleet Manager (la lista de nodos administrados). Tu instancia debe aparecer en línea.
    > Si no aparece después de 10 minutos, revisa tres cosas: que el rol esté asignado, que tenga IP pública y que el grupo de seguridad deje la salida abierta.
12. **Abre una sesión.** EC2 → selecciona la instancia → Conectar → pestaña Session Manager → Conectar. Se abre una terminal en el navegador.
13. **Prueba unos comandos:**
    ```bash
    whoami
    cat /etc/os-release
    sudo dnf check-update
    ```
    > `whoami` responde `ssm-user`: el usuario que crea Systems Manager para las sesiones. Escribe `exit` para salir.

**Un comando sin entrar**

14. **Systems Manager → Run Command → Ejecutar comando.** Busca el documento `AWS-RunShellScript`.
15. **Comandos:**
    ```bash
    uptime
    df -h
    ```
16. **Destino:** elige la instancia manualmente. No guardes la salida en S3. Ejecuta.
17. **Mira el resultado.** Entra al ID del comando → la instancia → ver salida.
    > Con 1 instancia da igual. Con 200, este es el mismo clic. Por eso existe.

## Comprueba que funcionó
- La instancia aparece en línea en Fleet Manager.
- Abriste una terminal y `whoami` dijo `ssm-user`, con el grupo de seguridad sin reglas de entrada.
- Run Command terminó con estado Correcto y ves la salida de `uptime`.

## Reto extra (opcional)
Busca tu sesión en CloudTrail (historial de eventos, nombre de evento `StartSession`). ¿Aparece tu usuario? Compara eso con un SSH normal, donde AWS no sabe quién entró.

## Limpieza
La instancia es lo que cobra. No te vayas sin esto:
1. **EC2 → Instancias:** selecciona `lab-m8-ssm` → Estado de la instancia → Terminar.
2. **Espera a que diga Terminada.** El disco se borra solo con ella.
3. **EC2 → Grupos de seguridad:** borra `sin-entrada` (solo se deja borrar cuando la instancia ya terminó).
4. **IAM → Roles:** puedes dejar `rol-ec2-ssm`, no cobra. Si no lo vas a usar, bórralo.

Para comprobar: EC2 → Instancias no muestra nada en ejecución, EC2 → Volúmenes está vacío y en Direcciones IP elásticas no hay ninguna (no creaste, pero revisa).

## Así lo pregunta el examen

**1.** Una empresa quiere que sus administradores accedan a la terminal de instancias EC2 sin abrir puertos de entrada ni manejar llaves SSH, y que cada sesión quede registrada. ¿Qué debe usar?
- A. Un bastion host con el puerto 22 abierto
- B. AWS Systems Manager Session Manager ✅
- C. Amazon Inspector
- D. AWS Direct Connect

*Por qué:* Session Manager abre la terminal a través del agente, sin puertos de entrada ni llaves, y registra las sesiones. El bastion sigue necesitando el puerto 22 y llaves, Inspector busca vulnerabilidades y Direct Connect es una conexión de red dedicada.

**2.** Según el modelo de responsabilidad compartida, ¿quién debe aplicar los parches de seguridad del sistema operativo de una instancia EC2?
- A. AWS
- B. El cliente ✅
- C. El fabricante del sistema operativo
- D. Nadie, porque EC2 se actualiza solo

*Por qué:* en EC2 (infraestructura como servicio), el sistema operativo es tuyo. AWS cuida el hardware y la virtualización. Systems Manager te ayuda a parchar, pero la responsabilidad sigue siendo del cliente. Distinto es un servicio administrado como RDS, donde AWS sí parcha el motor.
