---
modulo: 3
nivel: basico
titulo: "Tu propia bahía: crea tu primera VPC"
servicios: [Amazon VPC]
dominio_examen: "3 Tecnología y servicios en la nube (redes) y 2 Seguridad y cumplimiento (grupos de seguridad y ACL de red)"
tiempo: "35 min"
costo: "0 USD"
olvidado_un_mes: "0 USD (la VPC, las subredes, las tablas de rutas y el internet gateway no cobran)"
creditos: ""
verificado: "2026-11-10 contra la documentación de AWS; falta recorrer las pantallas"
beta: true
---
**La misión:** armar tu propia red privada en AWS, con una parte que mira a internet y otra escondida, y entender qué hace que una sea pública y la otra no.

## Para qué te sirve
Todo lo que lances en AWS vive dentro de una red. Si entiendes la tuya, entiendes por qué un servidor "no carga" o por qué una base de datos está a salvo. En el examen siempre preguntan qué hace pública a una subred y la diferencia entre grupo de seguridad y ACL de red.

## Antes de empezar
- Tu cuenta del módulo 1, entrando con tu usuario IAM, en us-east-1.
- Costo: 0 USD. Tiempo: 35 minutos.
- Esta VPC la vas a usar en el lab intermedio y en el avanzado. No la borres si vas a seguir.

## Paso a paso

**Crear la red**

1. **Abre la consola de VPC.** Busca `VPC` en la barra de arriba. Confirma que estás en EE. UU. Este (Norte de Virginia).
2. **Crear VPC → "VPC y más".** Esta opción arma la VPC con todo lo que necesita y te muestra un mapa a la derecha.
3. **Llénala así:**
   - Generar automáticamente nombres: activado, con el nombre `navegante`.
   - Bloque CIDR IPv4: `10.0.0.0/16` (el que viene).
   - Zonas de disponibilidad: 2.
   - Subredes públicas: 2. Subredes privadas: 2.
   - Gateways NAT: Ninguno.
   - Puntos de enlace de la VPC: Ninguno.
   > Revisa dos veces la línea del NAT. Si eliges uno, empieza a cobrar apenas se crea (lo vemos en el avanzado, con cronómetro).
4. **Mira el mapa antes de crear.** Vas a ver la VPC, 4 subredes, tablas de rutas y un internet gateway. Ubica cuál subred está conectada a qué tabla.
5. **Crear VPC.** Tarda unos segundos. Al final, Ver VPC.

**Recorrerla**

6. **Subredes.** En el menú de la izquierda, Subredes, y filtra por tu VPC. Tienes 4: dos `public` y dos `private`, cada par en una zona distinta (`us-east-1a` y `us-east-1b`).
   > Fíjate en la columna de IPv4 disponibles. A cada subred AWS le reserva 5 direcciones, por eso el número no es redondo.
7. **La tabla de rutas pública.** Tablas de rutas → la que dice `public` → pestaña Rutas. Tiene dos líneas: `10.0.0.0/16 → local` y `0.0.0.0/0 → igw-...`.
   > Esa segunda línea es todo el secreto: una subred es pública porque su tabla de rutas manda el tráfico de internet a un internet gateway.
8. **Una tabla de rutas privada.** Abre una de las que dicen `private`. Solo tiene la ruta `local`. Sus servidores se hablan entre ellos, pero no tienen salida a internet.
9. **El internet gateway.** Menú Gateways de internet. Hay uno, en estado Attached a tu VPC. Es la puerta de la bahía al mar.
10. **La ACL de red.** Menú ACL de red → la de tu VPC → Reglas de entrada. La que viene por defecto deja pasar todo. Es un filtro a nivel de subred, sin memoria: revisa la ida y la vuelta por separado.
11. **El grupo de seguridad por defecto.** Menú Grupos de seguridad → `default` de tu VPC. Es un firewall a nivel de servidor, con memoria: si dejó entrar algo, deja salir la respuesta sola.

## Comprueba que funcionó
- En Sus VPC aparece `navegante-vpc` con el CIDR `10.0.0.0/16`.
- Tienes 4 subredes en 2 zonas de disponibilidad.
- Puedes señalar, sin mirar esta guía, la ruta que hace pública a una subred.
- En Gateways NAT no hay nada (o solo cosas en estado Eliminado).

## Reto extra (opcional)
Mira la VPC por defecto que AWS te creó con la cuenta. ¿Sus subredes son públicas o privadas? Demuéstralo con su tabla de rutas. No la borres: algunos labs la usan.

## Limpieza
No hay nada que cobre. Deja la VPC `navegante` para los labs intermedio y avanzado.
Si no vas a seguir: Sus VPC → selecciona `navegante-vpc` → Acciones → Eliminar VPC. Se borran con ella las subredes, las tablas de rutas y el internet gateway.

## Así lo pregunta el examen

**1.** ¿Qué hace que una subred de una VPC sea pública?
- A. Que tenga un grupo de seguridad que permita todo el tráfico.
- B. Que su tabla de rutas tenga una ruta hacia un internet gateway. ✅
- C. Que esté en una zona de disponibilidad distinta.
- D. Que su bloque CIDR sea más grande que el de las privadas.

*Por qué:* lo público lo define la ruta `0.0.0.0/0` hacia el internet gateway. El grupo de seguridad filtra tráfico pero no da salida a internet, la zona de disponibilidad no tiene que ver y el tamaño del CIDR solo dice cuántas IP caben.

**2.** Una empresa necesita un firewall a nivel de instancia que recuerde las conexiones y deje salir las respuestas automáticamente. ¿Qué debe usar?
- A. Una ACL de red.
- B. Un grupo de seguridad. ✅
- C. Una tabla de rutas.
- D. Un internet gateway.

*Por qué:* el grupo de seguridad trabaja a nivel de instancia y tiene estado (stateful). La ACL de red trabaja a nivel de subred y no tiene estado, así que revisa ida y vuelta por separado. La tabla de rutas dice a dónde va el tráfico, no lo filtra, y el internet gateway es la salida a internet.
