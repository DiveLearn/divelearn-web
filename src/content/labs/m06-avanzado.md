---
modulo: 6
nivel: avanzado
titulo: "El pasillo seguro: conecta tu servidor EC2 a tu base RDS"
servicios: [Amazon EC2, Amazon RDS, Amazon VPC]
dominio_examen: "2 Seguridad y cumplimiento (grupos de seguridad) y 3 Tecnología y servicios en la nube (cómputo y bases de datos)"
tiempo: "60 min (más 15 si tienes que crear la base otra vez)"
costo: "~0,05 USD (1 a 2 horas con EC2 y RDS prendidos)"
olvidado_un_mes: "~25 USD (RDS ~14 + EC2 con IP pública ~11)"
creditos: ""
verificado: "2026-11-10 contra la documentación de AWS; falta recorrer las pantallas"
beta: true
---
**La misión:** que tu servidor web pueda leer y escribir en tu base de datos, y que nadie más en Internet pueda siquiera tocarle la puerta.

## Para qué te sirve
Casi toda aplicación real tiene dos capas: un servidor que atiende a la gente y una base de datos detrás. Que se hablen sin dejar la base expuesta es de lo que más frustra al empezar, y se resuelve con una sola regla bien puesta. En el examen esto aparece como grupos de seguridad, mínimo privilegio y defensa en profundidad.

## Antes de empezar
- Haber hecho el lab básico de este módulo. Si ya borraste `bitacora-db`, créala otra vez con los pasos 2 a 8 del básico (acceso público: No). La actividad de créditos de RDS ya la cobraste allá.
- Haber hecho el lab básico del módulo 5 (lanzar una instancia y entrar con EC2 Instance Connect).
- Todo en us-east-1 y en la VPC por defecto.
- Costo: unos centavos si limpias el mismo día.

## Paso a paso

**El servidor de la aplicación**

1. **Lanza una instancia:** nombre `app-bitacora`, Amazon Linux 2023, `t3.micro`, sin par de claves, VPC por defecto con IP pública.
2. **Grupo de seguridad nuevo:** `sg-app-bitacora`, sin ninguna regla de entrada por ahora (desmarca SSH, HTTP y HTTPS).
3. **Lánzala** y, como en el módulo 5, edita `sg-app-bitacora` para agregar SSH con origen en la lista de prefijos `com.amazonaws.us-east-1.ec2-instance-connect`.

**La primera prueba (que debe fallar)**

4. **Copia el punto de enlace** de `bitacora-db` (RDS → Bases de datos → Conectividad y seguridad).
5. **Entra a `app-bitacora`** con EC2 Instance Connect e instala el cliente de MySQL:
   ```bash
   sudo dnf install -y mariadb105
   ```
6. **Intenta conectarte** (cambia `TU-ENDPOINT` por el que copiaste):
   ```bash
   mysql -h TU-ENDPOINT -P 3306 -u admin -p --connect-timeout=10
   ```
   > Se queda pensando y termina en error de tiempo agotado. No es la contraseña: el grupo de seguridad de la base no deja pasar a nadie. Así se ve un problema de red: silencio, no un "acceso denegado".

**El pasillo**

7. **Abre el grupo `sg-bitacora-db`** (desde la base → Conectividad y seguridad → el enlace del grupo).
8. **Editar reglas de entrada → Agregar regla:**
   - Tipo: MYSQL/Aurora (puerto 3306).
   - Origen: personalizado, escribe `sg-` y elige **`sg-app-bitacora`**.
   - Descripción: `Solo desde el servidor de la app`.
   - Si hay alguna otra regla (por ejemplo, con tu IP), bórrala.
   > El origen no es una IP: es otro grupo de seguridad. Significa "cualquier instancia que tenga puesto `sg-app-bitacora`". Si mañana lanzas tres servidores más con ese grupo, entran solos; si quitas el grupo, pierden el acceso. Sin anotar IP que cambian.
9. **Guarda las reglas.**

**La segunda prueba (que debe funcionar)**

10. **Repite el comando del paso 6** y escribe la contraseña de `admin`.
    > Ahora ves el prompt `MySQL [(none)]>`. Estás dentro.
11. **Crea tu bitácora y escribe en ella:**
    ```sql
    CREATE DATABASE navegacion;
    USE navegacion;
    CREATE TABLE viajes (
      id INT AUTO_INCREMENT PRIMARY KEY,
      barco VARCHAR(50),
      puerto VARCHAR(50),
      fecha DATE
    );
    INSERT INTO viajes (barco, puerto, fecha) VALUES
      ('Caracola', 'Cartagena', '2026-11-01'),
      ('Albatros', 'Valparaíso', '2026-11-03');
    SELECT * FROM viajes;
    exit
    ```
    > Fíjate en la diferencia con DynamoDB del lab intermedio: aquí definiste las columnas antes de guardar nada. Eso es un esquema fijo.

**Prueba que la puerta sigue cerrada para los demás**

12. **Desde CloudShell** (que no es tu servidor de la app), intenta lo mismo:
    ```bash
    nc -zv -w 5 TU-ENDPOINT 3306
    ```
    > Falla. CloudShell está fuera de tu VPC y la base no es pública. Solo `app-bitacora` tiene el pasillo. Si `nc` no estuviera instalado, basta con ver que el nombre resuelve a una IP privada (`172.31...`) con `nslookup TU-ENDPOINT`.

## Comprueba que funcionó
- La primera conexión falló por tiempo agotado y la segunda funcionó, sin cambiar nada en la base, solo el grupo de seguridad.
- `SELECT * FROM viajes;` muestra los dos viajes.
- El grupo `sg-bitacora-db` tiene una sola regla de entrada, con origen `sg-app-bitacora`.
- Desde CloudShell no hay conexión al puerto 3306.

## Reto extra (opcional)
Lanza una segunda instancia sin `sg-app-bitacora` e intenta conectarte desde ella. Luego agrégale `sg-app-bitacora` como grupo adicional (Acciones → Seguridad → Cambiar grupos de seguridad) y vuelve a probar, sin tocar la base. Termínala al final.

## Limpieza
En este orden:
1. **Borra la base `bitacora-db`:** Acciones → Eliminar, desmarca **Crear instantánea final** y **Retener copias de seguridad automatizadas**, confirma. Es lo que más cobra.
2. **Termina** `app-bitacora` (y la instancia del reto, si la hiciste).
3. **Revisa RDS → Instantáneas** (Manual y Del sistema) y **Copias de seguridad automatizadas → Retenidas**: nada de `bitacora-db`.
4. **Borra los grupos de seguridad,** cuando la base y las instancias ya no existan: primero `sg-bitacora-db` (tiene la regla que apunta al otro) y después `sg-app-bitacora`.
5. **Comprueba:** RDS → Bases de datos en 0, EC2 → Instancias en ejecución en 0, y ningún volumen EBS disponible.

## Así lo pregunta el examen

**1.** Una base de datos Amazon RDS solo debe aceptar conexiones de los servidores de aplicación en Amazon EC2. ¿Cuál es la forma MÁS segura de configurarlo?
- A. Hacer la base de datos pública y proteger la contraseña.
- B. Agregar en el grupo de seguridad de la base una regla de entrada en el puerto de la base cuyo origen sea el grupo de seguridad de los servidores. ✅
- C. Abrir el puerto 3306 a `0.0.0.0/0` y usar cifrado.
- D. Poner los servidores y la base en cuentas de AWS distintas.

*Por qué:* referenciar el grupo de seguridad deja entrar solo a las instancias que lo tienen, aunque cambien sus IP, y la base sigue sin ser pública. A y C exponen la base a todo Internet (el cifrado protege los datos en tránsito, no quién llega a la puerta) y D no restringe nada por sí mismo.

**2.** ¿Qué afirmación sobre los grupos de seguridad es correcta?
- A. Funcionan a nivel de subred y no tienen estado.
- B. Funcionan a nivel de instancia y tienen estado: si dejan entrar una solicitud, la respuesta sale sola. ✅
- C. Permiten crear reglas de denegación explícitas.
- D. Por defecto permiten todo el tráfico de entrada.

*Por qué:* el grupo de seguridad es el firewall de cada recurso y recuerda las conexiones. A describe una ACL de red, C también es de las ACL de red (los grupos de seguridad solo tienen reglas de permitir) y D es al revés: por defecto niegan toda la entrada y permiten toda la salida.
