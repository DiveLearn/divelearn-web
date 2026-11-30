---
modulo: 0
nivel: avanzado
titulo: "Arma un servidor dentro de tu computador: tu primera máquina virtual"
servicios: [Amazon EC2, Amazon EBS, AWS Nitro System]
dominio_examen: "Base para el dominio 3 Tecnología (cómputo) y 2 Seguridad (responsabilidad compartida)"
tiempo: "60 a 90 min"
costo: "0 USD (VirtualBox y Ubuntu son gratis)"
olvidado_un_mes: "0 USD (solo ocupa unos 10 GB de tu disco)"
creditos: ""
verificado: "2026-11-10 contra la documentación de AWS; falta recorrer las pantallas de VirtualBox y del instalador de Ubuntu"
beta: true
---
**La misión:** instalar un servidor Linux dentro de tu computador, entrar por la terminal y comprobar que una instancia de EC2 es exactamente esto, solo que en el centro de datos de AWS.

## Para qué te sirve
Toda la nube se apoya en la virtualización: un servidor físico grande dividido en muchas máquinas virtuales. Cuando lo armas tú, EC2 deja de ser una caja negra. Y en el examen aparecen el hipervisor, las imágenes (AMI) y quién parcha el sistema operativo; hoy los tocas con tus manos.

## Antes de empezar
- Un computador con al menos 8 GB de RAM y 25 GB libres en disco (los anotaste en el lab básico).
- Haber hecho el lab intermedio: vas a usar la terminal.
- Costo: 0 USD. Tiempo: 60 a 90 minutos (la mayoría es esperar descargas).
- Vamos a instalar Ubuntu Server, sin escritorio gráfico. Es a propósito: así se ven los servidores de verdad, y así se ve una instancia de EC2.

## Paso a paso

**Preparar el astillero**

1. **Revisa que la virtualización esté activa.** En Windows: Administrador de tareas → Rendimiento → CPU → debe decir "Virtualización: Habilitado". En Mac viene activa.
   > Si dice deshabilitado, se activa en la BIOS del equipo. Busca cómo hacerlo para tu marca y modelo antes de seguir.
2. **Descarga e instala VirtualBox** desde virtualbox.org. Elige el paquete de tu sistema. Si tu Mac tiene chip Apple (M1 en adelante), elige el de Apple Silicon.
3. **Descarga Ubuntu Server** en su versión LTS más reciente desde ubuntu.com/download/server. Es un archivo `.iso`.
   > Con chip Apple necesitas la versión para ARM. En Windows o Mac con Intel, la normal (amd64). Si no coincide con tu procesador, la máquina no arranca.

**Construir la máquina**

4. **Crea la máquina virtual.** En VirtualBox, botón Nueva. Nombre: `mi-ec2-casera`. Elige el `.iso` que descargaste. Marca la opción de omitir la instalación desatendida (Skip Unattended Installation): la vas a hacer tú para ver cada paso.
5. **Asigna el hardware.** Memoria: 2048 MB. Procesadores: 2. Disco virtual: 25 GB, de tamaño dinámico (solo ocupa lo que usa).
   > Acabas de elegir un "tipo de instancia" a mano: 2 vCPU y 2 GB es casi un `t3.small`.
6. **Inicia la máquina** y sigue el instalador con las flechas y Enter:
   - Idioma y teclado.
   - Tipo de instalación: Ubuntu Server.
   - Red: deja lo que propone. Fíjate en la IP que muestra, casi siempre `10.0.2.15`. Es una IP privada, como las de una VPC.
   - Disco: usar el disco completo. Sin miedo: es el disco virtual de 25 GB, no el de tu computador.
   - Tu nombre, nombre del servidor y un usuario con contraseña.
   - Marca instalar OpenSSH server. Es lo que permite entrar a un servidor desde otra máquina, igual que en EC2.
   - No elijas paquetes extra.
7. **Espera y reinicia.** Cuando termine, elige reiniciar. Si te pide quitar el medio de instalación, presiona Enter.

**Entrar al servidor**

8. **Inicia sesión** con tu usuario. Estás en una terminal, sin ventanas ni mouse.
9. **Saca la ficha técnica de tu servidor**, como hiciste con tu computador:
   ```bash
   cat /etc/os-release
   nproc
   free -h
   df -h /
   ip a
   ```
   > Debería decir 2 procesadores, unos 2 GB de memoria y un disco de unos 25 GB. Es la máquina que tú definiste, no la tuya real.
10. **Actualiza el sistema:**
    ```bash
    sudo apt update && sudo apt upgrade -y
    ```
    > Esto lo haces tú, no Ubuntu ni VirtualBox. En EC2 pasa igual: parchar el sistema operativo es responsabilidad del cliente.
11. **Toma una instantánea.** Apaga con `sudo poweroff`. En VirtualBox, selecciona la máquina, abre sus instantáneas (Snapshots) y toma una llamada `recien-instalada`.
    > Es la misma idea de una instantánea de EBS: una foto del disco para volver atrás o para crear otra máquina igual.

**Tradúcelo a AWS**

12. **Llena esta tabla en tus notas:**

| En tu computador | En AWS |
|---|---|
| VirtualBox (el hipervisor) | AWS Nitro System |
| La máquina `mi-ec2-casera` | Una instancia de Amazon EC2 |
| El archivo `.iso` de Ubuntu | Una AMI |
| 2 CPU y 2048 MB que elegiste | El tipo de instancia |
| El disco virtual de 25 GB | Un volumen de Amazon EBS |
| La instantánea | Una instantánea (snapshot) de EBS |
| La IP `10.0.2.15` | La IP privada en una VPC |
| `sudo poweroff` | Detener la instancia |

## Comprueba que funcionó
- La máquina arranca, entras con tu usuario y `nproc` dice 2.
- Ves la instantánea `recien-instalada` en VirtualBox.
- Tu tabla está llena y puedes explicar qué hace el hipervisor.

## Reto extra (opcional)
Crea una segunda máquina clonando la primera desde la instantánea. Arranca las dos al mismo tiempo y mira cuánta memoria le queda a tu computador. Eso que sientes es por qué en la nube eliges el tamaño justo.

## Limpieza
1. Apaga la máquina (`sudo poweroff`).
2. Si no la vas a usar más, en VirtualBox haz clic derecho sobre ella → Eliminar → elige borrar todos los archivos. Si hiciste el reto, borra también el clon.
3. Borra el `.iso` de tu carpeta de Descargas.
4. Comprueba en el almacenamiento de tu computador que recuperaste el espacio.

No hay nada cobrando: no usaste AWS. Si la dejas instalada solo ocupa disco.

## Así lo pregunta el examen

**1.** ¿Qué componente permite que varias máquinas virtuales compartan un mismo servidor físico, aisladas entre sí?
- A. El balanceador de carga
- B. El hipervisor ✅
- C. La zona de disponibilidad
- D. La AMI

*Por qué:* el hipervisor reparte el hardware real entre las máquinas virtuales y las mantiene separadas; en AWS esa base es el AWS Nitro System. El balanceador reparte tráfico, la zona de disponibilidad es un grupo de centros de datos y la AMI es la imagen con la que arranca la instancia.

**2.** Según el modelo de responsabilidad compartida, ¿quién instala los parches de seguridad del sistema operativo de una instancia de Amazon EC2?
- A. AWS
- B. El cliente ✅
- C. El fabricante del sistema operativo
- D. AWS Support, si el cliente tiene plan Business

*Por qué:* en EC2 el sistema operativo invitado es del cliente, así que los parches también. AWS se encarga del hardware, la red y el hipervisor. El fabricante publica los parches pero no los instala, y ningún plan de soporte cambia esa división.
