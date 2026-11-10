---
modulo: 5
nivel: intermedio
titulo: "El práctico del puerto: reparte el tráfico con un balanceador"
servicios: [Elastic Load Balancing, Application Load Balancer, Amazon EC2]
dominio_examen: "3 Tecnología y servicios en la nube (cómputo, alta disponibilidad) y 1 Conceptos de la nube"
tiempo: "50 min"
costo: "~0,10 USD (1 hora con el balanceador y 2 instancias)"
olvidado_un_mes: "~48 USD (balanceador ~18 + sus 2 IP públicas ~7 + 2 instancias ~23)"
creditos: ""
verificado: "2026-11-10 contra la documentación de AWS; falta recorrer las pantallas"
beta: true
---
**La misión:** poner dos servidores en dos zonas distintas detrás de una sola dirección web, y comprobar que si uno se cae la página sigue arriba.

## Para qué te sirve
Un solo servidor es un punto único de falla. Con un balanceador repartes las visitas y, si un servidor se enferma, deja de mandarle tráfico. Es la base de la alta disponibilidad, y en el examen aparece como "distribuir tráfico entre instancias en varias zonas de disponibilidad".

## Antes de empezar
- Haber hecho el lab básico de este módulo (ya sabes lanzar una instancia con datos de usuario).
- Región us-east-1, VPC por defecto.
- Costo: unos 10 centavos si limpias en la misma hora. **Ojo:** este es el recurso que más gente olvida prendido. El balanceador cobra por hora aunque nadie lo visite.

## Paso a paso

**Los grupos de seguridad**

1. **Grupo del balanceador.** EC2 → Grupos de seguridad → Crear. Nombre `sg-alb-puerto`, VPC por defecto, regla de entrada HTTP (80) desde `0.0.0.0/0`.
2. **Grupo de los servidores.** Crea `sg-web-flota` con una regla de entrada HTTP (80) cuyo origen sea el grupo `sg-alb-puerto` (empieza a escribir `sg-` y elígelo).
   > Así los servidores solo aceptan visitas que vienen del balanceador. Nadie puede saltárselo entrando directo a la IP de una instancia.

**Dos servidores en dos zonas**

3. **Lanza la primera instancia** como en el lab básico: nombre `web-a`, Amazon Linux 2023, `t3.micro`, sin par de claves. En Configuración de red → Editar, elige la subred de `us-east-1a` y el grupo existente `sg-web-flota`. Pega los mismos datos de usuario del lab básico.
4. **Lanza la segunda.** Selecciona `web-a` → Acciones → Imagen y plantillas → Lanzar más como esta. Cambia el nombre a `web-b` y la subred a `us-east-1b`. Revisa que los datos de usuario se hayan copiado.
   > Cada página dice el nombre de su servidor. Así vas a ver quién te contesta.

**El grupo de destino**

5. **EC2 → Grupos de destino → Crear grupo de destino.** Tipo: Instancias. Nombre `tg-flota`. Protocolo HTTP, puerto 80, VPC por defecto. La comprobación de estado en la ruta `/`.
6. **Registra los destinos:** selecciona `web-a` y `web-b`, puerto 80, inclúyelas como pendientes y crea el grupo.

**El balanceador**

7. **EC2 → Balanceadores de carga → Crear → Application Load Balancer.**
   - Nombre: `alb-puerto`.
   - Esquema: expuesto a Internet. Tipo de dirección IP: IPv4.
   - Mapeo de red: VPC por defecto, marca `us-east-1a` y `us-east-1b` (las zonas de tus instancias).
   - Grupo de seguridad: quita el predeterminado y deja solo `sg-alb-puerto`.
   - Agente de escucha: HTTP, puerto 80, acción predeterminada reenviar a `tg-flota`.
8. **Créalo y espera** a que el estado pase de Aprovisionando a Activo (unos minutos).
9. **Revisa el grupo de destino** → pestaña Destinos. Las dos instancias deben decir Healthy (en buen estado).
   > Si dicen Unhealthy, casi siempre es el grupo de seguridad: revisa que `sg-web-flota` acepte HTTP desde `sg-alb-puerto`.

**La prueba**

10. **Copia el Nombre de DNS del balanceador** y ábrelo con `http://`. Recarga varias veces.
    > El nombre del servidor va cambiando entre las dos IP privadas. Eso es el balanceo.
11. **Prueba la puerta lateral.** Abre la IP pública de `web-a` directamente. No debería cargar: los servidores solo aceptan al balanceador.
12. **Tumba un servidor.** Detén `web-a`. Espera un minuto y mira el grupo de destino: queda una sola instancia sana. Recarga la página del balanceador.
    > La página sigue arriba, ahora siempre desde `web-b`. Tus usuarios ni se enteraron.

## Comprueba que funcionó
- El DNS del balanceador muestra a veces un servidor y a veces el otro.
- La IP pública de una instancia no responde directo.
- Con `web-a` detenida, la página sigue funcionando desde `web-b`.

## Reto extra (opcional)
Agrega una regla al agente de escucha: si la ruta es `/estado`, devolver una respuesta fija con el texto `todo en orden`, sin pasar por las instancias. Es el enrutamiento por ruta que hace que el ALB sea de "capa 7".

## Limpieza
En este orden, porque cada cosa depende de la anterior:
1. **Borra el balanceador** `alb-puerto` (Acciones → Eliminar balanceador de carga). Es el que más cobra.
2. **Borra el grupo de destino** `tg-flota`. No deja borrarlo mientras el balanceador exista.
3. **Termina** `web-a` y `web-b`.
4. **Borra los grupos de seguridad:** primero `sg-web-flota` (hace referencia al otro) y luego `sg-alb-puerto`. Si alguno dice que está en uso, espera a que las instancias terminen y el balanceador desaparezca.
5. **Comprueba** en el panel de EC2: 0 instancias en ejecución, 0 balanceadores de carga y 0 grupos de destino.
   > Mañana revisa Billing and Cost Management → Facturas: el cargo de Elastic Load Balancing no debería seguir subiendo.

## Así lo pregunta el examen

**1.** Una aplicación web corre en varias instancias de Amazon EC2 en dos zonas de disponibilidad. ¿Qué servicio distribuye automáticamente el tráfico entrante entre esas instancias?
- A. Amazon Route 53
- B. Amazon EC2 Auto Scaling
- C. Elastic Load Balancing ✅
- D. Amazon CloudFront

*Por qué:* Elastic Load Balancing reparte las solicitudes entre destinos sanos en varias zonas. Auto Scaling agrega o quita instancias según la demanda, pero no reparte tráfico. Route 53 es DNS y CloudFront es la red de entrega de contenido en el borde.

**2.** ¿Qué práctica mejora la alta disponibilidad de una aplicación en AWS?
- A. Usar una instancia más grande en una sola zona de disponibilidad.
- B. Desplegar instancias en varias zonas de disponibilidad detrás de un balanceador de carga. ✅
- C. Detener las instancias por la noche.
- D. Usar instancias de spot para todo.

*Por qué:* si una zona falla, las instancias de la otra siguen atendiendo. A crece en tamaño pero sigue teniendo un punto único de falla, C ahorra plata pero baja la disponibilidad y D abarata, pero AWS puede interrumpir las instancias de spot.
