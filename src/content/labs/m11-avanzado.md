---
modulo: 11
nivel: avanzado
titulo: "Limpieza total y cierre: deja la cuenta en cero"
servicios: [AWS Billing and Cost Management, AWS Cost Explorer, AWS Resource Explorer, AWS Global View, Amazon EC2, Amazon S3, Amazon VPC, AWS Account Management]
dominio_examen: "4 Facturación, precios y soporte y 3 Tecnología (regiones)"
tiempo: "60 min"
costo: "0 USD"
olvidado_un_mes: "Depende de lo que haya quedado prendido de labs anteriores: un NAT Gateway olvidado pasa de 30 USD al mes"
creditos: ""
verificado: "2026-11-10 contra la documentación de AWS; falta recorrer las pantallas"
beta: true
---
**La misión:** revisar tu cuenta en todas las regiones hasta estar segura de que nada te está cobrando, y decidir con calma qué hacer con ella.

## Para qué te sirve
Terminar un proyecto en la nube también es apagarlo bien. Es lo que se te olvida a ti y a cualquier equipo: un NAT, una IP, un snapshot en otra región. Este lab es tu última revisión de puerto antes de bajarte del barco. Y en el examen, saber qué herramienta usar para encontrar costos es puntaje seguro del dominio 4.

## Antes de empezar
- Tu usuario IAM para la auditoría. El usuario raíz solo si al final decides cerrar la cuenta.
- La lista de labs que hiciste en el curso. Mírala: te dice qué buscar.
- Costo: 0 USD. Vas a borrar, no a crear.

## Paso a paso

**1. Sigue la plata**

1. **Abre Billing and Cost Management → Facturas** (Bills). Mira el mes actual y el anterior. Despliega por servicio y por región.
   > En plan Free no te cobran, pero lo que uses se descuenta de tus créditos. Un recurso olvidado se come los créditos y, si se acaban, la cuenta se cierra.
2. **Abre Cost Explorer.** Agrupa por servicio con los últimos 3 meses y luego agrupa por región. Anota todo servicio con costo distinto de cero.
3. **Revisa Créditos.** Compara el saldo con el que tenías hace una semana. Si baja sin que estés haciendo labs, algo sigue prendido.

**2. Busca en todas las regiones**

4. **Abre AWS Resource Explorer.** Si te ofrece activar la búsqueda entre regiones, acéptala. Luego busca sin filtro para ver todo lo que hay en la cuenta.
   > Los recursos nuevos sin etiquetas pueden tardar hasta un par de horas en aparecer. Si recién lo activas, vuelve más tarde para la revisión final. Tag Editor (en Resource Groups) también sirve: eliges todas las regiones y "All resource types".
5. **Abre AWS Global View** (desde el panel de EC2 o buscándolo en la consola). Muestra en una sola tabla, por región, instancias, volúmenes, IPs elásticas, NAT gateways, VPCs y buckets.
6. **Revisa uno por uno estos sospechosos de siempre**, en cada región que aparezca con algo:

| Recurso | Dónde mirarlo | Por qué cobra |
|---|---|---|
| Instancias EC2 | EC2 → Instancias | Por hora encendida; una detenida igual cobra su disco |
| Volúmenes EBS | EC2 → Volúmenes | Por GB al mes, aunque no estén conectados |
| Snapshots | EC2 → Snapshots | Por GB al mes |
| AMIs propias | EC2 → AMIs | Cada AMI guarda snapshots detrás |
| IPs elásticas | EC2 → IPs elásticas | Toda IPv4 pública cobra por hora, conectada o no |
| NAT Gateway | VPC → Gateways NAT | Por hora y por GB procesado |
| Load Balancers | EC2 → Balanceadores de carga | Por hora |
| Bases RDS y snapshots | RDS → Bases de datos y Instantáneas | Por hora y por GB |
| Buckets S3 | S3 → Buckets | Por GB guardado y solicitudes |
| Funciones Lambda, tablas DynamoDB | Sus consolas | Casi siempre gratis si no hay tráfico, pero revisa |

**3. Borra en orden**

7. **Primero lo que depende de otros:** load balancers, luego instancias (terminar, no solo detener), luego NAT Gateways.
8. **Después libera las IPs elásticas** que quedaron sueltas.
9. **Luego borra volúmenes, snapshots y AMIs** que ya no necesitas. Para una AMI: anula su registro (deregister) y después borra su snapshot.
10. **Vacía y borra los buckets** que no vas a usar. Un bucket con objetos no se deja borrar.
11. **Las VPCs que creaste** van al final. La VPC por defecto puede quedarse: no cobra.

**4. Decide qué hacer con la cuenta**

12. **Elige una de estas tres:**

| Opción | Qué pasa | Para quién |
|---|---|---|
| Dejarla en plan Free | Sigue sin cobrarte. Termina a los 6 meses o al gastar los créditos. Luego se cierra sola y tienes 90 días para pasarla a Paid sin perder nada | Si vas a seguir practicando hasta el examen |
| Pasarla a Paid | Los créditos que te queden se siguen usando y lo que pase de ahí se cobra. La cuenta no se cierra | Si quieres seguir construyendo después del curso. Antes, deja tu presupuesto de Budgets activo |
| Cerrarla | Dejas de usar los servicios. Durante 90 días puedes reabrirla; después se cierra para siempre y AWS borra el contenido | Si ya terminaste y no la vas a usar |

13. **Si eliges pasar a Paid:** en la consola de Billing and Cost Management busca la opción para actualizar tu plan (Upgrade) y sigue la guía. El paso contrario, volver de Paid a Free, no existe.
14. **Si eliges cerrarla:**
    - Descarga lo que quieras guardar antes.
    - Si quieres reusar ese correo para otra cuenta de AWS algún día, cámbialo antes de cerrar: después no se puede.
    - Entra como **usuario raíz** (un usuario IAM no ve el botón).
    - Arriba a la derecha, tu nombre de cuenta → **Cuenta** (Account) → botón **Cerrar cuenta**.
    - Escribe el ID de tu cuenta para confirmar y vuelve a elegir Cerrar cuenta.
    > Te llega un correo de confirmación. Al mes siguiente puede llegarte una última factura por el uso anterior al cierre. No tienes que borrar recursos para cerrar, pero si la reabres, los que dejaste vuelven a cobrar. Por eso limpiar primero. Y no borres la app de MFA del raíz durante esos 90 días: la necesitas para entrar si quieres reabrirla.

## Comprueba que funcionó
- Resource Explorer y Global View no muestran nada que tú hayas creado, solo lo que trae la cuenta por defecto (como la VPC por defecto).
- Cost Explorer, mirando por día, se queda en cero o casi cero los días siguientes.
- Tu saldo de créditos deja de bajar.
- Tienes escrita tu decisión: Free, Paid o cerrada, y por qué.

## Reto extra (opcional)
Abre CloudShell y escribe un ciclo que recorra todas las regiones habilitadas (`aws ec2 describe-regions`) y en cada una cuente instancias, volúmenes, IPs elásticas y NAT gateways. Compara tu resultado con Global View.

## Limpieza
Este lab es la limpieza. Lo único que puede quedar, porque no cobra, es tu usuario IAM, tu presupuesto de Budgets y la VPC por defecto. Si cerraste la cuenta, guarda el correo de confirmación hasta que pasen los 90 días.

Y si llegaste hasta aquí: terminaste Navegando en AWS. Ya sabes moverte en la consola, cuidar la plata y leer una pregunta del examen sin miedo. Agenda tu fecha. Estás lista, estás listo.

## Así lo pregunta el examen

**1.** Una empresa quiere ver en qué servicios gastó más durante los últimos 6 meses, agrupado por mes. ¿Qué herramienta debe usar?
- A. AWS Pricing Calculator
- B. AWS Budgets
- C. AWS Cost Explorer ✅
- D. AWS Trusted Advisor

*Por qué:* Cost Explorer muestra y agrupa el gasto que ya ocurrió, por servicio, región o tiempo. La calculadora estima antes de construir, Budgets alerta cuando pasas un monto que defines y Trusted Advisor da recomendaciones (algunas de costo), pero no es un reporte de gasto histórico.

**2.** ¿Qué es cierto sobre cerrar una cuenta de AWS?
- A. Se borra todo de inmediato y no hay vuelta atrás.
- B. Solo un usuario IAM con AdministratorAccess puede cerrarla.
- C. Hay un periodo de 90 días en el que puedes reabrirla; después se cierra para siempre. ✅
- D. Las instancias reservadas dejan de facturarse en el momento del cierre.

*Por qué:* el periodo posterior al cierre dura 90 días y en ese tiempo la cuenta se puede reabrir. A es falsa por ese mismo periodo, B es al revés (solo el usuario raíz puede cerrarla en una cuenta independiente) y D es falsa: las instancias reservadas y los Savings Plans se siguen facturando hasta que vencen.
