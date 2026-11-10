---
modulo: 6
nivel: basico
titulo: "Contrata al bibliotecario: tu primera base de datos en RDS"
servicios: [Amazon RDS, Amazon VPC]
dominio_examen: "3 Tecnología y servicios en la nube (bases de datos) y 2 Seguridad (responsabilidad compartida)"
tiempo: "45 min (15 son de esperar a que se cree)"
costo: "~0,03 USD (1 a 2 horas prendida, se descuenta de tus créditos)"
olvidado_un_mes: "~14 USD (db.t4g.micro + 20 GB)"
creditos: "Amazon RDS (+20 USD)"
verificado: "2026-11-10 contra la documentación de AWS; falta recorrer las pantallas"
beta: true
---
**La misión:** tener una base de datos MySQL funcionando en la nube sin instalar nada, mirar todo lo que AWS hace por ti y borrarla sin dejar copias cobrando.

## Para qué te sirve
Instalar, parchar y respaldar una base de datos es trabajo pesado que no le suma nada a tu negocio. RDS lo hace por ti: tú decides el motor, el tamaño y la red, AWS se encarga del resto. En el examen RDS es la respuesta a "base de datos relacional administrada", y cae seguro en preguntas de responsabilidad compartida y de Multi-AZ.

## Antes de empezar
- Tu cuenta en us-east-1, entrando con tu usuario IAM. Vamos a usar la VPC por defecto.
- Si vas a hacer el lab avanzado el mismo día, puedes dejar esta base prendida y borrarla al final del avanzado.
- Costo: unos centavos si la borras el mismo día. Al final AWS te da 20 USD por la actividad de RDS.

## Paso a paso

**Crear la base**

1. **Empieza desde el recuadro Explora AWS** de la página de inicio y elige la actividad de Amazon RDS. Así te cuenta para los créditos.
   > Si no ves el recuadro, entra a RDS → Crear base de datos. El lab funciona igual, pero no hay garantía de que sume los 20 USD.
2. **Método: Creación estándar.** Así ves todas las opciones (la creación fácil las esconde).
3. **Motor: MySQL.** Deja la versión que propone.
4. **Plantilla: Capa gratuita.** Te deja una sola instancia (Single-AZ) y una clase pequeña.
   > Con el plan Free solo puedes usar db.t3.micro o db.t4g.micro, en una sola zona. Multi-AZ no está disponible: lo vas a ver gris.
5. **Configuración:**
   - Identificador: `bitacora-db`.
   - Usuario maestro: `admin`.
   - Administración de credenciales: autoadministrada. Escribe una contraseña larga y guárdala en tu gestor.
   > La otra opción guarda la contraseña en AWS Secrets Manager, que es lo correcto en producción, pero cobra unos centavos al mes por secreto.
6. **Clase y almacenamiento:** deja lo que puso la plantilla (db.t4g.micro o db.t3.micro, 20 GB). Si ves marcada la escalabilidad automática del almacenamiento, desmárcala.
7. **Conectividad:**
   - No conectarse a un recurso informático EC2 (eso lo hacemos a mano en el avanzado).
   - VPC por defecto.
   - **Acceso público: No.** La base solo se alcanza desde dentro de la VPC. Esto no se negocia.
   - Grupo de seguridad de VPC: crear nuevo, con el nombre `sg-bitacora-db`.
8. **Revisa el costo estimado** que muestra la página antes del botón final y haz clic en **Crear base de datos**.
   > Tarda entre 10 y 15 minutos. Mientras tanto, AWS está creando la máquina, instalando MySQL, configurando la red y programando las copias de seguridad.

**Lo que AWS hace por ti**

9. **Abre `bitacora-db`** cuando diga Disponible. En Conectividad y seguridad mira:
   - **Punto de enlace y puerto (3306).** Es la dirección que usan las aplicaciones.
   - **Zona de disponibilidad** donde quedó y la marca **Accesible públicamente: No**.
   - El grupo de seguridad. Si el asistente le agregó una regla de entrada con tu IP, bórrala: la base no es pública, así que no sirve, y en el avanzado la abrimos solo para el servidor que la necesita.
10. **Pestaña Mantenimiento y copias de seguridad.** Mira la ventana de mantenimiento (cuándo AWS aplica parches) y las copias automáticas con su periodo de retención.
11. **Pestaña Monitorización.** Mira CPU, conexiones y almacenamiento libre. Nadie instaló un agente: viene incluido.
12. **Intenta pensar cómo entrarías por SSH.** No hay forma: en RDS no tienes acceso al sistema operativo. Ese es justo el trato: AWS se encarga de él.

**Haz un cambio de administrador**

13. **Modifica la base:** botón Modificar → cambia el periodo de retención de copias a 3 días → Continuar → Aplicar inmediatamente.
    > En tu propio servidor esto sería configurar un cron, un script y un lugar donde guardar los respaldos. Aquí es un número.

## Comprueba que funcionó
- `bitacora-db` dice Disponible, con un punto de enlace que termina en `.rds.amazonaws.com`.
- Accesible públicamente dice No.
- La retención de copias dice 3 días.
- Después de la limpieza, en Billing and Cost Management → Créditos aparecen 20 USD más (pueden tardar).

## Reto extra (opcional)
Toma una instantánea manual (Acciones → Tomar instantánea). Fíjate que, a diferencia de las automáticas, la manual no se borra sola aunque borres la base. Bórrala tú en la limpieza.

## Limpieza
1. **Si vas a hacer el lab avanzado hoy,** deja la base y salta esta limpieza: la haces al final del avanzado.
2. **Borra la base:** selecciona `bitacora-db` → Acciones → Eliminar.
   - Desmarca **Crear instantánea final**.
   - Desmarca **Retener copias de seguridad automatizadas**.
   - Marca la casilla de que entiendes que no habrá copias y escribe la confirmación que te pida.
   > Si el botón no te deja, revisa que no tenga activada la protección contra eliminación (Modificar → desmárcala → Aplicar inmediatamente).
3. **Revisa Instantáneas** (RDS → Instantáneas). Pestañas Manual y Del sistema: no debe quedar ninguna de `bitacora-db`. Si hiciste el reto, borra la tuya.
4. **Revisa Copias de seguridad automatizadas** en el menú de RDS: pestaña Retenidas vacía.
5. **Borra el grupo de seguridad** `sg-bitacora-db` en EC2 → Grupos de seguridad, cuando la base ya no exista.
6. **Comprueba** que Bases de datos dice 0. Una instantánea olvidada cobra por GB al mes; es poco, pero es plata que se va sin que lo veas.

## Así lo pregunta el examen

**1.** Una empresa migra su base de datos MySQL a Amazon RDS. ¿Qué tarea pasa a ser responsabilidad de AWS?
- A. Diseñar las tablas y los índices.
- B. Aplicar parches al sistema operativo y al motor de la base de datos. ✅
- C. Decidir quién tiene acceso a los datos.
- D. Cifrar la contraseña del usuario maestro en el código de la aplicación.

*Por qué:* en un servicio administrado AWS cuida la infraestructura, el sistema operativo y el parchado del motor. El esquema (A), los permisos sobre los datos (C) y el manejo de credenciales en tu aplicación (D) siguen siendo tuyos.

**2.** Una aplicación usa Amazon RDS y necesita seguir funcionando si falla una zona de disponibilidad completa. ¿Qué debe activar?
- A. Una réplica de lectura en la misma zona.
- B. Una implementación Multi-AZ. ✅
- C. Copias de seguridad automáticas.
- D. Una instancia de mayor tamaño.

*Por qué:* Multi-AZ mantiene una copia en espera en otra zona y hace la conmutación por error automática. Las réplicas de lectura sirven para repartir lecturas (rendimiento), las copias de seguridad sirven para recuperar datos pero no evitan la caída, y una instancia más grande sigue estando en una sola zona.
