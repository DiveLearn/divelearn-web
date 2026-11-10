---
modulo: 4
nivel: intermedio
titulo: "Engancha un disco extra a tu servidor con EBS"
servicios: [Amazon EBS, Amazon EC2, EC2 Instance Connect]
dominio_examen: "3 Tecnología y servicios en la nube (almacenamiento en bloque, snapshots)"
tiempo: "45 min"
costo: "~0,03 USD (1 hora de t3.micro + IP pública + discos y snapshot de horas)"
olvidado_un_mes: "~12 USD (t3.micro ~7,60 + IP pública ~3,65 + 9 GB de EBS ~0,72 + snapshot ~0,05)"
creditos: ""
verificado: "2026-11-10 contra la documentación de AWS; falta recorrer las pantallas"
beta: true
---
**La misión:** crear un disco nuevo, conectarlo a tu servidor como si fuera un disco externo, guardarle algo y sacarle una copia de seguridad.

## Para qué te sirve
EBS es el disco duro de tus servidores y de las bases de datos que montas en EC2. Separar el disco del servidor es una de las ideas grandes de la nube: el servidor se puede borrar y el disco seguir vivo. En el examen preguntan qué almacenamiento usar para una instancia, qué pasa con los datos al apagarla y cómo se respalda un volumen.

## Antes de empezar
- Tu cuenta en us-east-1. Usamos la VPC por defecto (la que AWS crea con la cuenta).
- Costo: unos 3 centavos si lo haces en una hora y limpias.
- Ojo: el disco extra **no se borra solo** cuando terminas la instancia. Está en la Limpieza.

## Paso a paso

**El servidor**

1. **Grupo de seguridad.** EC2 → Grupos de seguridad → Crear. Nombre `ssh-instance-connect`, VPC por defecto. Regla de entrada: SSH, puerto 22, origen la lista de prefijos `com.amazonaws.us-east-1.ec2-instance-connect` (escribe `ec2-instance-connect` en el buscador del origen).
   > Así solo entra la consola de AWS, no todo internet. Si hiciste el lab intermedio del módulo 3, es el mismo truco.
2. **Lanza la instancia.** Nombre `barco-ebs`, Amazon Linux 2023, `t3.micro`, sin par de claves, VPC por defecto, IP pública habilitada, grupo `ssh-instance-connect`. Deja el disco raíz de 8 GiB `gp3`.
3. **Anota su zona de disponibilidad.** En el detalle de la instancia, pestaña Redes. Por ejemplo `us-east-1c`.

**El disco extra**

4. **EC2 → Volúmenes.** Ya hay uno de 8 GiB: es el disco raíz de tu instancia, también EBS.
5. **Crear volumen.**
   - Tipo: `gp3`. Tamaño: 1 GiB.
   - Zona de disponibilidad: **la misma de tu instancia**.
   - Etiqueta: clave `Name`, valor `bodega-extra`.
   > Un volumen EBS vive en una sola zona y solo se conecta a instancias de esa zona. Si eliges otra, tu instancia no aparece en la lista del paso siguiente.
6. **Conéctalo.** Cuando diga Disponible: selecciónalo → Acciones → Asociar volumen → instancia `barco-ebs` → deja el nombre de dispositivo sugerido (`/dev/sdf`) → Asociar.

**Prepararlo desde adentro**

7. **Entra al servidor.** `barco-ebs` → Conectar → EC2 Instance Connect → Conectar.
8. **Busca el disco nuevo:**
   ```bash
   lsblk
   ```
   > Vas a ver `nvme0n1` (8G, el raíz) y `nvme1n1` (1G, el nuevo). En instancias modernas como la t3, Linux nombra los discos EBS `nvme...`, aunque en la consola dijeras `/dev/sdf`. Si tu disco nuevo sale con otro número, usa ese en los comandos.
9. **Dale formato, móntalo y guárdale algo:**
   ```bash
   sudo mkfs -t xfs /dev/nvme1n1
   sudo mkdir /bodega
   sudo mount /dev/nvme1n1 /bodega
   echo "carga del navegante" | sudo tee /bodega/carga.txt
   df -h /bodega
   ```
   > `mkfs` borra todo lo que haya en el disco. Revisa que sea el de 1G y no el raíz.

**La copia de seguridad**

10. **Saca un snapshot.** EC2 → Volúmenes → `bodega-extra` → Acciones → Crear instantánea. Descripción: `respaldo bodega`. Crear.
11. **Míralo en EC2 → Instantáneas.** Espera a que diga Completado. Fíjate que el snapshot no tiene zona de disponibilidad: se guarda a nivel de región (por debajo, en S3).

## Comprueba que funcionó
- `df -h /bodega` muestra un disco de alrededor de 1 GB montado.
- `cat /bodega/carga.txt` devuelve "carga del navegante".
- En Volúmenes, `bodega-extra` dice En uso, y en Instantáneas tu respaldo dice Completado.

## Reto extra (opcional)
Crea un volumen nuevo a partir de tu snapshot, pero en **otra** zona de disponibilidad. Así se "muda" un disco de zona. No necesitas conectarlo a nada; bórralo al terminar.

## Limpieza
1. **Termina la instancia** `barco-ebs` y espera a que diga Terminada. Se borra su disco raíz de 8 GiB.
2. **Borra el disco extra.** EC2 → Volúmenes → `bodega-extra` (ahora dice Disponible) → Acciones → Eliminar volumen. Si hiciste el reto, borra también ese volumen.
   > Los volúmenes que conectas después de lanzar la instancia no se borran al terminarla. Es un olvido muy común.
3. **Borra el snapshot.** EC2 → Instantáneas → `respaldo bodega` → Acciones → Eliminar instantánea.
4. **Borra el grupo** `ssh-instance-connect`.
5. **Verifica:** Instancias en Terminada, Volúmenes vacío, Instantáneas vacío (con el filtro "De mi propiedad") e IP elásticas vacío.

## Así lo pregunta el examen

**1.** Una aplicación en EC2 necesita almacenamiento en bloque que conserve los datos cuando la instancia se detiene. ¿Qué debe usar?
- A. Almacén de instancias (instance store)
- B. Amazon EBS ✅
- C. Amazon S3
- D. Amazon S3 Glacier Flexible Retrieval

*Por qué:* EBS es almacenamiento en bloque que existe aparte de la instancia y conserva los datos al detenerla. El almacén de instancias también es en bloque, pero se pierde al detener o terminar la instancia. S3 y Glacier son almacenamiento de objetos, no discos que se montan.

**2.** Una empresa quiere respaldar un volumen EBS y poder recrearlo en otra zona de disponibilidad. ¿Qué debe hacer?
- A. Copiar el volumen a otra zona con AWS Direct Connect.
- B. Crear un snapshot de EBS y crear un volumen nuevo desde él en la otra zona. ✅
- C. Asociar el mismo volumen a una instancia de la otra zona.
- D. Activar el versionamiento en el volumen.

*Por qué:* los snapshots se guardan a nivel de región, así que sirven para crear volúmenes en cualquier zona de esa región. Direct Connect es un enlace de red con tu centro de datos, un volumen solo se asocia a instancias de su misma zona, y el versionamiento es una función de S3, no de EBS.
