---
modulo: 2
nivel: avanzado
titulo: "Un barco que no se hunde: dos servidores en dos zonas que se reparan solos"
servicios: [Amazon EC2 Auto Scaling, Amazon EC2, AWS CloudFormation, Elastic Load Balancing]
dominio_examen: "1 Conceptos de la nube (diseñar para fallas) y 3 Tecnología (zonas de disponibilidad, Auto Scaling)"
tiempo: "60 min"
costo: "~0,03 USD (2 t3.micro por 1 hora, sin IP pública)"
olvidado_un_mes: "~17 USD (2 t3.micro prendidas todo el mes + 2 discos de 8 GB)"
creditos: ""
verificado: "2026-11-10 contra la documentación de AWS; falta recorrer las pantallas y probar la plantilla"
beta: true
---
**La misión:** dibujar una arquitectura que aguanta la caída de un centro de datos, construir la parte de los servidores con una plantilla y apagarle uno a la fuerza para ver cómo AWS lo repone solo.

## Para qué te sirve
"Diseña para que falle" es una de las ideas que más se repite en AWS y en el examen. La respuesta casi siempre es la misma: varias zonas de disponibilidad y algo que reemplace lo que se cae. Hoy no solo lo dibujas, lo ves pasar en tu cuenta.

## Antes de empezar
- Tu cuenta del módulo 1, con tu usuario IAM, en us-east-1. Tu presupuesto de 10 USD activo.
- Haber hecho el lab intermedio (vas a usar CloudFormation otra vez).
- Papel o diagrams.net para dibujar.
- Costo: unos 3 centavos de dólar si borras todo en una hora. Si lo olvidas prendido, unos 17 USD al mes. La limpieza es de un clic, no la saltes.

## Paso a paso

**El plano en papel**

1. **Dibuja la región.** Un cuadro grande: `us-east-1`.
2. **Dibuja dos zonas de disponibilidad** adentro, separadas: `us-east-1a` y `us-east-1b`. Son centros de datos distintos, con su propia energía y red.
3. **Pon un servidor (EC2) en cada zona.**
4. **Encima de las dos zonas, un balanceador de carga** (Application Load Balancer) que recibe a los usuarios de internet y reparte el tráfico entre los dos servidores.
5. **Rodea los dos servidores con una línea punteada** y escribe `Auto Scaling: siempre 2`. Ese es el que repone un servidor si se cae.
   > Pregúntate: si se apaga toda la zona `a`, ¿la tienda sigue abierta? Con este dibujo, sí. Con un solo servidor, no.

**Construir los servidores**

El balanceador lo armas en el módulo 5 (cobra por hora aunque nadie lo use). Hoy construyes la parte que se repara sola.

6. **Anota dos subredes.** Abre VPC → Subredes. En la VPC por defecto hay una subred por zona. Copia el ID de la de `us-east-1a` y el de la de `us-east-1b`.
   > Elige esas dos. En algunas cuentas hay una zona de Virginia que no ofrece `t3.micro` y la pila fallaría.
7. **Crea el archivo `alta-disponibilidad.yaml`:**
   ```yaml
   AWSTemplateFormatVersion: "2010-09-09"
   Description: Lab DiveLearn M2, dos servidores en dos zonas con Auto Scaling

   Parameters:
     Subredes:
       Type: List<AWS::EC2::Subnet::Id>
       Description: Dos subredes de la VPC por defecto, en zonas distintas
     ImagenLinux:
       Type: AWS::SSM::Parameter::Value<AWS::EC2::Image::Id>
       Default: /aws/service/ami-amazon-linux-latest/al2023-ami-kernel-default-x86_64

   Resources:
     PlantillaServidor:
       Type: AWS::EC2::LaunchTemplate
       Properties:
         LaunchTemplateData:
           ImageId: !Ref ImagenLinux
           InstanceType: t3.micro
           NetworkInterfaces:
             - DeviceIndex: 0
               AssociatePublicIpAddress: false
           MetadataOptions:
             HttpTokens: required

     GrupoServidores:
       Type: AWS::AutoScaling::AutoScalingGroup
       Properties:
         MinSize: "2"
         MaxSize: "2"
         DesiredCapacity: "2"
         VPCZoneIdentifier: !Ref Subredes
         LaunchTemplate:
           LaunchTemplateId: !Ref PlantillaServidor
           Version: !GetAtt PlantillaServidor.LatestVersionNumber
         Tags:
           - Key: Name
             Value: lab-m2-ha
             PropagateAtLaunch: true
   ```
   > Los servidores no tienen IP pública ni puertos abiertos: nadie de afuera puede entrar y no pagas la IP pública. La imagen es la última de Amazon Linux, que AWS publica en un parámetro, así la plantilla no se vuelve vieja.
8. **Crea la pila** en CloudFormation como en el lab intermedio. Nombre: `lab-m2-ha`. En Subredes marca las dos que anotaste. Envía y espera `CREATE_COMPLETE` (2 a 4 minutos).
9. **Mira lo que nació.** En EC2 → Instancias hay dos `lab-m2-ha` en estado En ejecución. Fíjate en la columna Zona de disponibilidad: una en `a` y otra en `b`.

**La tormenta**

10. **Hunde un servidor.** Selecciona la instancia de `us-east-1a` → Estado de la instancia → Terminar (eliminar) instancia → confirma.
11. **Mira cómo reacciona Auto Scaling.** EC2 → Grupos de Auto Scaling → el grupo de tu pila → pestaña Actividad. En unos minutos aparece que una instancia salió y otra nueva se lanzó.
    > Nadie hizo nada. El grupo tenía la orden "siempre 2" y la cumplió. Si toda la zona `a` estuviera caída, la lanzaría en la `b`.
12. **Confirma** en EC2 → Instancias: otra vez dos en ejecución, una de ellas nueva.

**Tu conclusión**

13. **Escribe en tus notas, en tres frases:** qué parte del dibujo ya probaste, qué falta (el balanceador) y qué pasaría en tu tienda si tuvieras un solo servidor en una sola zona.

## Comprueba que funcionó
- En la pestaña Actividad del grupo ves la instancia que terminaste y la que la reemplazó.
- Tienes de nuevo dos instancias `lab-m2-ha`, en dos zonas.
- Tu dibujo tiene región, dos zonas, dos servidores, balanceador y Auto Scaling.

## Reto extra (opcional)
Actualiza la pila cambiando la plantilla para que mínimo, máximo y deseado sean 3. ¿En qué zona pone Auto Scaling la tercera? Vuelve a 2 o borra la pila al terminar.

## Limpieza
1. **Borra la pila.** CloudFormation → `lab-m2-ha` → Eliminar. Esto termina las instancias, borra el grupo de Auto Scaling y la plantilla de lanzamiento. Espera `DELETE_COMPLETE`.
   > No termines las instancias a mano antes: el grupo las volvería a crear. Siempre se borra el grupo (o la pila).
2. **Comprueba EC2 → Instancias:** las `lab-m2-ha` deben decir Terminada (desaparecen de la lista en un rato).
3. **Comprueba EC2 → Grupos de Auto Scaling:** vacío.
4. **Comprueba EC2 → Volúmenes:** no queda ningún disco de este lab. Los discos se borran al terminar las instancias.
5. Si no vas a usar más CloudFormation por ahora, vacía y borra el bucket `cf-templates-...` en S3.

## Así lo pregunta el examen

**1.** Una empresa quiere que su aplicación siga funcionando si falla un centro de datos completo. ¿Cuál es la forma MÁS económica de lograrlo?
- A. Usar una instancia de Amazon EC2 más grande.
- B. Desplegar la aplicación en varias zonas de disponibilidad. ✅
- C. Desplegar la aplicación en varias regiones.
- D. Usar un Dedicated Host.

*Por qué:* las zonas de disponibilidad están separadas físicamente dentro de una región, así que una falla en una no tumba a la otra. Una instancia más grande sigue siendo un solo punto de falla, varias regiones también funciona pero cuesta más y es más complejo de lo que pide el caso, y un Dedicated Host es un servidor físico dedicado, no más disponibilidad.

**2.** Una instancia de un grupo de Amazon EC2 Auto Scaling falla y se termina. ¿Qué hace Auto Scaling?
- A. Envía un correo y espera a que un administrador lance otra.
- B. Lanza una instancia nueva para mantener la capacidad deseada. ✅
- C. Mueve el grupo completo a otra región.
- D. Restaura la instancia desde la última copia de AWS Backup.

*Por qué:* Auto Scaling vigila que siempre haya la cantidad deseada de instancias sanas y reemplaza las que faltan, sin intervención humana. No avisa y espera, no cambia de región y no restaura copias de seguridad: lanza una instancia nueva desde la plantilla.
