---
modulo: 3
nivel: avanzado
titulo: "Un canal de salida: NAT Gateway para tu subred privada"
servicios: [Amazon VPC, NAT Gateway, Amazon EC2, EC2 Instance Connect Endpoint]
dominio_examen: "3 Tecnología y servicios en la nube (redes) y 2 Seguridad y cumplimiento (defensa por capas)"
tiempo: "60 min"
costo: "~0,10 USD si lo haces en 1 o 2 horas y limpias"
olvidado_un_mes: "~45 USD (NAT Gateway ~33 + su IP elástica ~3,65 + t3.micro ~7,60 + disco ~0,64)"
creditos: ""
verificado: "2026-11-10 contra la documentación de AWS; falta recorrer las pantallas"
beta: true
---
**La misión:** que un servidor escondido en tu subred privada pueda salir a internet a buscar actualizaciones, sin que nadie de afuera pueda entrar a él.

## Para qué te sirve
Es la arquitectura que vas a ver en casi todas las empresas: bases de datos y servidores internos en subredes privadas, con una salida controlada. En el examen la respuesta a "las instancias privadas necesitan descargar parches sin ser accesibles desde internet" es siempre NAT gateway.

## Antes de empezar
- La VPC `navegante` del lab básico (con sus subredes `public1` y `private1` en `us-east-1a`).
- Tiempo: una hora. Pon una alarma en el celular para dentro de 90 minutos que diga "BORRAR NAT".

> **OJO CON ESTE LAB: el NAT Gateway es el recurso más caro del curso.**
> Cobra ~0,045 USD por cada hora prendido (la hora empezada se cobra completa) más ~0,045 USD por GB que pasa por él. Su IP elástica cobra ~0,005 USD por hora aparte.
> Olvidado un mes son unos **33 USD solo el NAT**, y unos 45 USD con todo el lab. Eso es casi la mitad de tus créditos de registro.
> Haz el lab de corrido y la Limpieza el mismo día, completa, incluida la IP elástica.

## Paso a paso

**El barco escondido**

1. **Grupo de seguridad para el privado.** Consola de VPC → Grupos de seguridad → Crear.
   - Nombre: `privado-navegante`. VPC: `navegante-vpc`.
   - Regla de entrada: SSH, puerto 22, origen `10.0.0.0/16` (solo desde adentro de tu VPC).
2. **Lanza la instancia.** EC2 → Lanzar instancia.
   - Nombre: `barco-privado`. Amazon Linux 2023, `t3.micro`, sin par de claves.
   - Red: VPC `navegante-vpc`, subred `private1` (`us-east-1a`), Asignar IP pública: **Deshabilitar**.
   - Firewall: grupo existente `privado-navegante`.
3. **El acceso sin IP pública.** Consola de VPC → Puntos de enlace → Crear punto de enlace.
   - Nombre: `eice-navegante`. Tipo: EC2 Instance Connect Endpoint.
   - VPC: `navegante-vpc`. Grupo de seguridad: el `default` de la VPC. Subred: `private1`.
   - Crear. Espera a que pase de Pendiente a Disponible (unos minutos).
   > Este endpoint no cobra. Es una puerta para entrar tú, con tus permisos de IAM, a servidores privados. No le da salida a internet a nadie.

**Comprobar que está aislado**

4. **Entra al barco.** EC2 → `barco-privado` → Conectar → EC2 Instance Connect. Elige la opción de conectarte por IP privada usando el endpoint `eice-navegante` → Conectar.
5. **Intenta salir a internet:**
   ```bash
   curl -m 10 https://checkip.amazonaws.com
   ```
   > Después de 10 segundos falla por tiempo de espera. Es lo correcto: su tabla de rutas solo conoce la ruta `local`. Deja la terminal abierta.

**El canal de salida**

6. **Crea el NAT Gateway.** Consola de VPC → Gateways NAT → Crear gateway NAT. Desde aquí empieza a correr el taxímetro.
   - Nombre: `nat-navegante`.
   - Modo de disponibilidad: **Zonal** (si te lo pregunta).
   - Subred: **`public1`**. El NAT vive en la subred pública, porque él sí necesita salir por el internet gateway.
   - Tipo de conectividad: Pública.
   - IP elástica: asignar una nueva.
   - Crear. Espera a que diga Disponible. Anota la IP elástica.
7. **Abre el camino desde la subred privada.** Tablas de rutas → la de `private1` (`rtb-private1-us-east-1a`) → Rutas → Editar rutas → Agregar ruta:
   - Destino: `0.0.0.0/0`.
   - Objetivo: Gateway NAT → `nat-navegante`.
   - Guardar.

**Probarlo**

8. **Vuelve a la terminal del barco y repite:**
   ```bash
   curl -m 10 https://checkip.amazonaws.com
   ```
   > Ahora responde con una IP. Es la IP elástica de tu NAT: el mundo ve al NAT, nunca a tu servidor.
9. **Haz lo que haría en la vida real, actualizarse:**
   ```bash
   sudo dnf -y check-update
   ```
10. **Piensa en la entrada.** Desde tu computador no hay forma de abrir una conexión a `barco-privado`: no tiene IP pública y el NAT solo deja pasar respuestas a conexiones que salieron de adentro. Es un canal de un solo sentido.

## Comprueba que funcionó
- El primer `curl` falló y el segundo devolvió exactamente la IP elástica del NAT.
- La tabla de rutas de `private1` tiene `0.0.0.0/0 → nat-...`.
- `barco-privado` no tiene IP pública en ningún momento.

## Reto extra (opcional)
Mientras el NAT está prendido, busca en CloudWatch las métricas de tu NAT gateway y encuentra cuántos bytes salieron por él. Luego responde: si tuvieras servidores privados en las dos zonas, ¿qué pasa con los de `us-east-1b` si se cae la zona `us-east-1a` donde vive tu único NAT? (No lo construyas, cuesta el doble.)

## Limpieza
Hazla completa y en este orden. Lo más caro primero.

1. **Borra el NAT Gateway.** Gateways NAT → `nat-navegante` → Acciones → Eliminar gateway NAT → escribe la confirmación. Espera a que diga Eliminado (unos minutos).
2. **Libera la IP elástica. Esto NO pasa solo.** Borrar el NAT desasocia la IP pero la deja en tu cuenta, cobrando ~3,65 USD al mes sin hacer nada. Ve a IP elásticas → selecciónala → Acciones → Liberar direcciones IP elásticas.
3. **Quita la ruta muerta.** En la tabla de rutas de `private1`, la ruta `0.0.0.0/0` queda en estado Blackhole. Edítala y elimínala (o se va sola si borras la VPC en el paso 7).
4. **Termina la instancia** `barco-privado` y espera a que diga Terminada.
5. **Borra el endpoint** `eice-navegante` en Puntos de enlace.
6. **Borra el grupo de seguridad** `privado-navegante`.
7. **Si terminaste el módulo, borra la VPC** `navegante-vpc` (Acciones → Eliminar VPC). Si te da error, es que algo de los pasos anteriores sigue vivo.

**Verifica que no quedó nada cobrando:**
- Gateways NAT: solo aparece `nat-navegante` en estado Eliminado (desaparece de la lista después de un rato).
- IP elásticas: la lista está vacía.
- EC2 → Instancias: todo en Terminada. Volúmenes: vacío.
- Mañana, en Billing and Cost Management, revisa que el cargo de NAT Gateway sea de 1 o 2 horas y que no siga subiendo.

## Así lo pregunta el examen

**1.** Unas instancias EC2 en una subred privada necesitan descargar parches de software desde internet, pero no deben aceptar conexiones iniciadas desde internet. ¿Qué debe usar la empresa?
- A. Un internet gateway conectado a la subred privada.
- B. Un NAT gateway. ✅
- C. Una conexión de emparejamiento de VPC (VPC peering).
- D. AWS Direct Connect.

*Por qué:* el NAT gateway deja salir el tráfico iniciado desde adentro y bloquea las conexiones que llegan desde afuera. Poner una ruta al internet gateway volvería pública la subred. El peering conecta dos VPC entre sí, no con internet, y Direct Connect es un enlace privado entre tu centro de datos y AWS.

**2.** Un administrador necesita entrar a instancias en subredes privadas sin abrir el puerto 22 a internet ni mantener un servidor bastión. ¿Qué servicio de AWS lo permite?
- A. Asignar una IP elástica a cada instancia.
- B. AWS Systems Manager Session Manager. ✅
- C. Agregar una regla SSH desde `0.0.0.0/0` en la ACL de red.
- D. Mover las instancias a una subred pública.

*Por qué:* Session Manager da acceso a la terminal usando permisos de IAM, sin puertos de entrada abiertos (en este lab usaste EC2 Instance Connect Endpoint, que resuelve lo mismo). A y D exponen las instancias a internet, y C abre SSH a todo el mundo, justo lo contrario de lo que se pide.
