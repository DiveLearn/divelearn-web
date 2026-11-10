---
modulo: 5
nivel: basico
titulo: "Bota tu primer barco: un servidor EC2 con página web"
servicios: [Amazon EC2, Amazon EBS, Amazon VPC]
dominio_examen: "3 Tecnología y servicios en la nube (cómputo) y 2 Seguridad (responsabilidad compartida, grupos de seguridad)"
tiempo: "40 min"
costo: "~0,02 USD (1 hora prendido, se descuenta de tus créditos)"
olvidado_un_mes: "~11 USD (t3.micro + IP pública + disco)"
creditos: "Amazon EC2 (+20 USD)"
verificado: "2026-11-10 contra la documentación de AWS; falta recorrer las pantallas"
beta: true
---
**La misión:** prender un servidor en la nube, ponerle una página web que puedas abrir desde tu celular, entrar a él desde el navegador y apagarlo bien al final.

## Para qué te sirve
Lanzar una instancia es el "hola mundo" de la nube. Aquí ves con tus ojos qué es una AMI, un tipo de instancia, un grupo de seguridad y la diferencia entre detener y terminar. Y en el examen EC2 está en todas partes: modelos de precio, responsabilidad compartida y quién parcha qué.

## Antes de empezar
- Tu cuenta del módulo 1, entrando con tu usuario IAM, en us-east-1 (Norte de Virginia).
- Vamos a usar la VPC por defecto. No necesitas la VPC del módulo 3.
- Costo: unos centavos si terminas la instancia el mismo día. Al final AWS te da 20 USD por la actividad de EC2.

## Paso a paso

**Lanzar**

1. **Empieza desde el recuadro Explora AWS** de la página de inicio de la consola y elige la actividad de Amazon EC2. Así te cuenta para los créditos. Te lleva al asistente para lanzar una instancia.
   > Si no ves el recuadro, ve a EC2 → Lanzar instancia. El lab funciona igual, pero no hay garantía de que sume los 20 USD.
2. **Nombre:** `mi-primer-barco`.
3. **AMI:** Amazon Linux 2023. Fíjate que dice que es apta para la capa gratuita.
   > La AMI es la plantilla del disco: sistema operativo y lo que venga instalado. Amazon Linux 2 ya no tiene soporte; usa la 2023.
4. **Tipo de instancia:** `t3.micro`. Con el plan Free solo puedes elegir unos pocos tipos (t3.micro, t3.small, t4g.micro, t4g.small y dos "flex" más grandes). Si eliges otro, no te deja lanzar.
5. **Par de claves:** elige continuar sin par de claves. Vas a entrar desde el navegador con EC2 Instance Connect, sin descargar llaves.
6. **Configuración de red.** Deja la VPC por defecto y la IP pública asignada automáticamente. En el grupo de seguridad, crea uno nuevo llamado `sg-mi-primer-barco`:
   - Desmarca permitir tráfico SSH. Lo agregamos bien en el paso 10.
   - Marca permitir tráfico HTTP desde Internet.
7. **Almacenamiento:** deja el disco de 8 GB gp3 que propone.
8. **Datos de usuario.** Abre Detalles avanzados, baja hasta el final y pega este script. Se ejecuta una sola vez, cuando la instancia arranca por primera vez:
   ```bash
   #!/bin/bash
   dnf install -y httpd
   systemctl enable --now httpd
   echo "<h1>Hola desde $(hostname -f)</h1><p>Servidor de prueba de DiveLearn</p>" > /var/www/html/index.html
   ```
9. **Lanza la instancia** y ve a la lista de Instancias. Espera a que diga En ejecución y que las comprobaciones de estado pasen (2/2).

**Entrar sin abrir la puerta a todo el mundo**

10. **Agrega la regla SSH solo para EC2 Instance Connect.** Abre tu instancia → pestaña Seguridad → clic en el grupo `sg-mi-primer-barco` → Editar reglas de entrada → Agregar regla:
    - Tipo: SSH.
    - Origen: personalizado, y en el buscador escribe `ec2-instance-connect`. Elige la lista de prefijos `com.amazonaws.us-east-1.ec2-instance-connect`.
    > Esa lista son las IP del servicio de AWS que te conecta desde el navegador. Así el puerto 22 no queda abierto a todo Internet (0.0.0.0/0), que es lo que más atacan los bots.
11. **Conéctate.** Selecciona la instancia → Conectar → pestaña EC2 Instance Connect → Conectar. Se abre una terminal en otra pestaña.
12. **Mira tu barco por dentro:**
    ```bash
    whoami
    cat /etc/os-release | head -2
    df -h /
    ```
    > Deberías ver `ec2-user`, Amazon Linux 2023 y un disco de unos 8 GB. Ese disco es un volumen EBS.

**Ver la página**

13. **Copia la Dirección IPv4 pública** de la instancia y ábrela en el navegador como `http://` (no `https://`). Pruébala también desde tu celular.
    > Ves "Hola desde ip-172-31-..." Ese nombre es la IP privada de la instancia dentro de la VPC.

**Detener no es lo mismo que terminar**

14. **Detén la instancia** (Estado de la instancia → Detener). Cuando diga Detenida, mira la IP pública: ya no está.
15. **Iníciala otra vez** y mira la IP pública: es otra. La página sigue ahí porque el disco EBS se conservó.
    > Detenida no cobra por cómputo, pero el disco EBS sí sigue cobrando. Terminada borra todo. Por eso, si querías una IP fija, se usa una IP elástica (que también cobra).

## Comprueba que funcionó
- Abriste la página desde el navegador y desde el celular.
- Entraste por EC2 Instance Connect sin descargar ninguna llave.
- Tu grupo de seguridad tiene HTTP abierto a Internet y SSH solo para la lista de prefijos de Instance Connect.
- Después de la limpieza, en Billing and Cost Management → Créditos aparecen 20 USD más (pueden tardar).

## Reto extra (opcional)
Antes de terminar, cambia el tipo de instancia a `t3.small`. Pista: hay que detenerla primero. ¿Qué cambió y qué siguió igual? Vuelve a mirar la Pricing Calculator del módulo 1: ¿cuánto más cuesta al mes?

## Limpieza
1. **Termina la instancia:** Estado de la instancia → Terminar (eliminar) instancia.
   > Espera a que diga Terminada. El volumen EBS se borra solo porque venía marcado para eliminarse al terminar.
2. **Revisa Volúmenes** (EC2 → Elastic Block Store → Volúmenes): no debe quedar ninguno disponible.
3. **Borra el grupo de seguridad** `sg-mi-primer-barco` (EC2 → Grupos de seguridad). Si dice que está en uso, la instancia todavía no ha terminado; espera un minuto. No cobra, pero es buena costumbre no dejar puertas viejas.
4. **Confirma en el panel de EC2** que Instancias (en ejecución) dice 0 y que no tienes IP elásticas.

## Así lo pregunta el examen

**1.** Una empresa usa instancias Amazon EC2. Según el modelo de responsabilidad compartida, ¿quién instala los parches de seguridad del sistema operativo de esas instancias?
- A. AWS, porque es un servicio administrado.
- B. El cliente. ✅
- C. AWS y el cliente por partes iguales.
- D. El proveedor de la AMI.

*Por qué:* EC2 es infraestructura como servicio: AWS cuida el hardware, la red y el hipervisor, y el cliente se encarga de todo lo que va del sistema operativo invitado hacia arriba. A sería cierto en un servicio como RDS o Lambda, C no existe como regla y D no aplica: quien usa la AMI es quien la mantiene.

**2.** Un equipo necesita servidores para una prueba de dos semanas. La carga no se puede interrumpir y no saben cuántas horas al día la van a usar. ¿Qué opción de compra de EC2 es la más adecuada?
- A. Instancias reservadas por 1 año.
- B. Instancias de spot.
- C. Instancias bajo demanda. ✅
- D. Hosts dedicados.

*Por qué:* bajo demanda no tiene compromiso y se paga por segundo, ideal para cargas cortas e impredecibles. Las reservadas y los Savings Plans exigen 1 o 3 años, las de spot son baratas pero AWS las puede interrumpir, y los hosts dedicados son para licencias o cumplimiento, no para ahorrar en una prueba.
