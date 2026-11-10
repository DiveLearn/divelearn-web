---
modulo: 0
nivel: basico
titulo: "Revisa tu sala de máquinas: lo que tu computador ya sabe de la nube"
servicios: [Amazon EC2, Amazon EBS, Amazon VPC]
dominio_examen: "Base para el dominio 1 Conceptos de la nube (no es tema directo del examen)"
tiempo: "25 min"
costo: "0 USD (no usa AWS)"
olvidado_un_mes: "0 USD"
creditos: ""
verificado: "2026-11-10 contra la documentación de AWS; falta recorrer las pantallas"
beta: true
---
**La misión:** anotar la ficha técnica de tu computador y descubrir que ya conoces las cuatro piezas de cualquier servidor en la nube.

## Para qué te sirve
Un servidor en AWS no es magia: tiene procesador, memoria, disco, sistema operativo y una dirección de red, igual que tu computador. Si sabes leer la ficha de tu máquina, vas a entender qué eliges cuando lances tu primera instancia de EC2. Y en el examen hay preguntas de por qué conviene alquilar en vez de comprar; aquí lo vas a ver con tu propio equipo.

## Antes de empezar
- Tu computador (Windows, Mac o Linux) y una hoja o archivo para tus notas del curso.
- No necesitas cuenta de AWS. Costo: 0 USD. Tiempo: 25 minutos.

## Paso a paso

**La ficha de tu barco**

1. **Sistema operativo, procesador y memoria.**
   - Windows: clic derecho en el botón Inicio → Sistema. Anota la edición de Windows, el procesador y la RAM instalada.
   - Mac: menú Apple → Acerca de esta Mac. Anota la versión de macOS, el chip y la memoria.
   - Linux: abre la terminal y escribe `cat /etc/os-release` y luego `free -h`.
2. **Cuántos núcleos tienes.**
   - Windows: abre el Administrador de tareas (Ctrl + Shift + Esc) → Rendimiento → CPU. Mira "Núcleos" y "Procesadores lógicos".
   - Mac: deja presionada la tecla Option, abre el menú Apple y elige Información del sistema. En Hardware ves el número de núcleos.
   - Linux: escribe `nproc`.
   > Los procesadores lógicos son lo que AWS llama vCPU. Guarda ese número.
3. **Disco: total y libre.**
   - Windows: Explorador de archivos → Este equipo. Mira el disco C:.
   - Mac: Configuración del Sistema → General → Almacenamiento.
   - Linux: `df -h /`.

**Tu dirección en la red**

4. **Tu IP local.**
   - Windows: abre PowerShell y escribe `ipconfig`. Busca "Dirección IPv4".
   - Mac: Configuración del Sistema → Red → tu conexión (Wi-Fi) → Detalles. O en la Terminal: `ipconfig getifaddr en0`.
   - Linux: `ip a`.
   > Casi seguro empieza por 192.168, 10 o 172. Esas son direcciones privadas: solo sirven dentro de tu casa.
5. **Tu IP pública.** En el navegador busca "cuál es mi IP". Ese número es con el que internet te ve, y lo comparten todos los equipos de tu casa.
   > Tu router hace de puerto: adentro cada barco tiene su muelle (IP privada), afuera todos salen con la misma bandera (IP pública).

**Tradúcelo a AWS**

6. **Copia esta tabla en tus notas y llena la columna del medio:**

| Pieza | Tu computador | En AWS se llama |
|---|---|---|
| Procesador (lógicos) | | vCPU, según el tipo de instancia de EC2 |
| Memoria RAM | | Memoria (GiB), según el tipo de instancia |
| Disco | | Volumen de Amazon EBS |
| Sistema operativo | | AMI (la imagen con la que arranca) |
| IP local | | IP privada dentro de una VPC |
| IP pública | | IP pública (en AWS tiene costo por hora) |

7. **Compara con un servidor pequeño de AWS.** Una instancia `t3.micro` tiene 2 vCPU y 1 GiB de memoria. Escribe en una frase si tu computador es más grande o más pequeño que eso.
8. **Piensa en la plata.** Escribe cuánto te costó tu computador y cuántos años esperas que te dure. Esa es una compra grande por adelantado. En la nube pagas por hora y lo apagas cuando no lo usas.

## Comprueba que funcionó
Tienes la tabla llena con tus seis datos, sabes cuál de tus IP es privada y cuál pública, y tienes una frase comparando tu equipo con una `t3.micro`.

## Reto extra (opcional)
Abre aws.amazon.com/ec2/instance-types/ y busca un tipo de instancia que se parezca a tu computador en vCPU y memoria. ¿Cómo se llama su familia?

## Limpieza
No hay nada que borrar. No usaste AWS.

## Así lo pregunta el examen

**1.** Una empresa compra servidores cada tres años y paga todo por adelantado. Si se pasa a AWS, ¿qué beneficio de la nube obtiene?
- A. Cambiar gastos variables por gastos de capital.
- B. Cambiar gastos de capital por gastos variables. ✅
- C. Dejar de pagar por la electricidad de sus oficinas.
- D. Tener servidores gratis durante el primer año.

*Por qué:* en la nube dejas de comprar equipos por adelantado (gasto de capital) y pagas solo lo que usas (gasto variable). A dice lo contrario, C no tiene que ver con los servidores y D no es cierto: el plan Free da créditos por tiempo limitado, no servidores gratis.

**2.** Un servidor en Amazon EC2 se quedó corto de memoria. ¿Qué hace la empresa?
- A. Compra una tarjeta de memoria y la envía al centro de datos de AWS.
- B. Cambia la instancia a un tipo con más memoria. ✅
- C. Agrega un volumen de Amazon EBS más grande.
- D. Abre un caso con AWS Support para que instalen más RAM.

*Por qué:* en EC2 la memoria y las vCPU vienen dadas por el tipo de instancia, así que se cambia el tipo. A y D no existen: el hardware lo maneja AWS. C da más disco, no más memoria.
