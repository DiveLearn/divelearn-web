---
modulo: 3
nivel: intermedio
titulo: "Amarra tu primer barco: un servidor web en la subred pública"
servicios: [Amazon EC2, Amazon VPC, EC2 Instance Connect]
dominio_examen: "3 Tecnología y servicios en la nube (cómputo y redes) y 2 Seguridad y cumplimiento (grupos de seguridad, responsabilidad compartida)"
tiempo: "45 min"
costo: "~0,02 USD (1 hora de t3.micro + IP pública)"
olvidado_un_mes: "~12 USD (t3.micro ~7,60 + IP pública ~3,65 + disco de 8 GB ~0,64)"
creditos: ""
verificado: "2026-11-10 contra la documentación de AWS; falta recorrer las pantallas"
beta: true
---
**La misión:** lanzar un servidor dentro de tu VPC, ver tu página web desde el navegador y entrar a él sin llaves ni puertos abiertos al mundo.

## Para qué te sirve
Aquí se juntan red y cómputo: por fin ves para qué armaste la VPC. Y aprendes a configurar un grupo de seguridad como se hace en el trabajo, que es la habilidad de seguridad número uno en AWS. En el examen aparece como "¿quién configura el firewall?" y "¿por qué no carga mi servidor?".

## Antes de empezar
- La VPC `navegante` del lab básico.
- Costo: unos 2 centavos si lo haces en una hora y limpias. Desde febrero de 2024 AWS cobra cada IP pública (~0,005 USD por hora), también la de tu servidor.
- No necesitas par de llaves ni abrir el puerto 22 a todo internet. Vas a entrar con EC2 Instance Connect desde el navegador.

## Paso a paso

**El firewall primero**

1. **Crea el grupo de seguridad.** Consola de VPC → Grupos de seguridad → Crear grupo de seguridad.
   - Nombre: `web-navegante`. Descripción: `Web publica y SSH solo desde Instance Connect`.
   - VPC: `navegante-vpc`.
2. **Regla de entrada 1: HTTP.** Tipo HTTP, puerto 80, origen `0.0.0.0/0`. Es una página web: tiene que verla cualquiera.
3. **Regla de entrada 2: SSH, pero no para todo el mundo.** Tipo SSH, puerto 22, origen personalizado. En el buscador escribe `ec2-instance-connect` y elige la lista de prefijos `com.amazonaws.us-east-1.ec2-instance-connect`.
   > Esa lista son las IP del servicio EC2 Instance Connect. Así el puerto 22 solo responde a la consola de AWS, no a los robots que barren internet buscando SSH abierto.
4. **Crear grupo de seguridad.** Deja las reglas de salida como vienen.

**El servidor**

5. **Consola de EC2 → Lanzar instancia.** Nombre: `web-muelle`.
6. **Imagen:** Amazon Linux 2023. **Tipo:** `t3.micro`.
7. **Par de claves:** continuar sin par de claves. No lo necesitas para Instance Connect.
8. **Configuración de red → Editar.**
   - VPC: `navegante-vpc`.
   - Subred: la que dice `public1` (zona `us-east-1a`).
   - Asignar IP pública automáticamente: Habilitar.
   - Firewall: seleccionar grupo existente → `web-navegante`.
9. **Almacenamiento:** deja el disco de 8 GiB `gp3`.
10. **Detalles avanzados → Datos de usuario.** Pega esto. Es un script que corre una sola vez al arrancar e instala el servidor web:
    ```bash
    #!/bin/bash
    dnf install -y httpd
    echo "<h1>Hola desde mi VPC navegante</h1>" > /var/www/html/index.html
    systemctl enable --now httpd
    ```
11. **Lanzar instancia.** Espera a que diga En ejecución y que las comprobaciones de estado pasen (2 de 2). Tarda 2 o 3 minutos.

**Probarlo**

12. **Abre tu página.** Copia la Dirección IPv4 pública de la instancia y ábrela en el navegador como `http://` + la IP.
    > Escribe `http://` a mano. Si el navegador la cambia a `https://` no va a cargar, porque solo abriste el puerto 80.
13. **Entra al servidor.** Selecciona la instancia → Conectar → pestaña EC2 Instance Connect → Conectar. Se abre una terminal en el navegador.
14. **Pregúntale su IP:**
    ```bash
    hostname -I
    ```
    > Solo sale una IP `10.0.x.x`. La IP pública no vive dentro del servidor: el internet gateway la traduce en la entrada de la bahía.
15. **Rompe el firewall a propósito.** En el grupo `web-navegante`, borra la regla HTTP y recarga tu página. Se queda pensando hasta que falla. Vuelve a agregar la regla y carga de nuevo.
    > Configurar el grupo de seguridad es tu parte del modelo de responsabilidad compartida. AWS cuida el hardware y la red física; quién entra a tu servidor lo decides tú.

## Comprueba que funcionó
- Ves "Hola desde mi VPC navegante" en el navegador.
- Entraste por EC2 Instance Connect sin crear llaves.
- Tu grupo de seguridad no tiene el puerto 22 abierto a `0.0.0.0/0`.
- Viste la página caer cuando quitaste la regla HTTP y volver cuando la pusiste.

## Reto extra (opcional)
Lanza una segunda instancia igual, pero en la subred `private1`, con IP pública habilitada. ¿Carga la página? Explica por qué no con la tabla de rutas del lab básico. Termínala apenas tengas la respuesta.

## Limpieza
1. **Termina la instancia.** EC2 → Instancias → `web-muelle` (y la del reto, si la hiciste) → Estado de la instancia → Terminar (eliminar) instancia.
2. **Espera a que diga Terminada.** Con eso se borra su disco de 8 GiB y se libera la IP pública.
3. **Borra el grupo `web-navegante`.** Solo deja borrarlo cuando ninguna instancia lo usa.
4. **Verifica:** en EC2 → Volúmenes no queda nada tuyo, y en IP elásticas no hay ninguna.
5. **Deja la VPC `navegante`** si vas a hacer el lab avanzado. Si no, bórrala como dice el lab básico.

## Así lo pregunta el examen

**1.** Según el modelo de responsabilidad compartida, ¿quién configura los grupos de seguridad de una instancia EC2?
- A. AWS
- B. El cliente ✅
- C. AWS y el cliente por partes iguales
- D. El proveedor de internet del cliente

*Por qué:* la configuración de red y firewall de tus recursos es responsabilidad tuya ("seguridad en la nube"). AWS es responsable de la infraestructura física, la red global y el hipervisor ("seguridad de la nube"). Tu proveedor de internet no tiene acceso a tu cuenta.

**2.** Un servidor web en una subred pública está en ejecución y tiene IP pública, pero la página no carga. ¿Cuál es la causa MÁS probable?
- A. La instancia necesita un tipo más grande.
- B. El grupo de seguridad no tiene una regla de entrada para el puerto 80. ✅
- C. La región no tiene zonas de disponibilidad suficientes.
- D. Falta un NAT gateway en la subred pública.

*Por qué:* el grupo de seguridad niega todo lo que no permites de forma explícita, así que sin la regla del puerto 80 la conexión no entra. El tamaño de la instancia no bloquea el tráfico, la cantidad de AZs no tiene que ver, y el NAT gateway sirve para que las subredes privadas salgan a internet, no para que entren visitas.
