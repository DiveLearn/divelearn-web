---
modulo: 0
nivel: intermedio
titulo: "Toma el timón: tus primeras órdenes en la terminal"
servicios: [AWS CLI, AWS CloudShell]
dominio_examen: "Base para el dominio 3 Tecnología (formas de usar AWS: consola, CLI, SDK)"
tiempo: "35 min"
costo: "0 USD (no usa AWS)"
olvidado_un_mes: "0 USD"
creditos: ""
verificado: "2026-11-10 contra la documentación de AWS; falta recorrer las pantallas"
beta: true
---
**La misión:** perderle el miedo a la terminal: moverte entre carpetas, crear y borrar archivos, y preguntarle algo a internet, todo escribiendo.

## Para qué te sirve
En la nube casi todo se puede hacer escribiendo comandos, y eso es lo que permite automatizar. En el módulo 1 vas a usar CloudShell, que es una terminal dentro de AWS, y los comandos de hoy son los mismos. En el examen te preguntan cuándo usar la consola, la CLI o el código; aquí entiendes por qué la terminal existe.

## Antes de empezar
- Tu computador. En Windows usa PowerShell (no el Símbolo del sistema): así los comandos son iguales en los tres sistemas.
- No necesitas cuenta de AWS. Costo: 0 USD. Tiempo: 35 minutos.

## Paso a paso

**Subir al puente**

1. **Abre la terminal.**
   - Windows: Inicio → escribe `PowerShell` → ábrelo.
   - Mac: Aplicaciones → Utilidades → Terminal.
   - Linux: Ctrl + Alt + T.
2. **Quién eres y dónde estás:**
   ```bash
   whoami
   hostname
   pwd
   ```
   > `pwd` te dice la carpeta en la que estás. Casi siempre es tu carpeta personal.
3. **Mira alrededor:**
   ```bash
   ls
   ```
   > Ves las mismas carpetas que en el explorador de archivos (Documentos, Descargas...). Es la misma información, solo que en texto.

**Tu bitácora**

4. **Crea una carpeta y entra:**
   ```bash
   mkdir bitacora
   cd bitacora
   pwd
   ```
5. **Crea un archivo con texto y léelo:**
   ```bash
   echo "Hoy zarpé en la terminal" > notas.txt
   cat notas.txt
   ```
6. **Copia y cambia de nombre:**
   ```bash
   cp notas.txt copia.txt
   mv copia.txt respaldo.txt
   ls
   ```
   > Deberías ver `notas.txt` y `respaldo.txt`.
7. **Dos trucos que te van a ahorrar horas.** Escribe `cat no` y presiona Tab: la terminal completa el nombre. Ahora presiona la flecha hacia arriba: vuelve el último comando.

**Hablar con el mundo**

8. **Pregunta dónde vive una página:**
   ```bash
   nslookup aws.amazon.com
   ```
   > Te devuelve direcciones IP. Eso es DNS: traduce nombres a números. En AWS ese trabajo lo hace Amazon Route 53.
9. **Mide la distancia:**
   ```bash
   ping aws.amazon.com
   ```
   > En Windows se detiene solo después de 4 intentos. En Mac y Linux sigue hasta que presiones Ctrl + C. Mira el tiempo en milisegundos: es la latencia, tema clave del módulo 1.

**Recoger el ancla**

10. **Borra lo que creaste:**
    ```bash
    rm respaldo.txt
    rm notas.txt
    cd ..
    rmdir bitacora
    ls
    ```
    > `cd ..` sube una carpeta. `rmdir` solo borra carpetas vacías, por eso primero borras los archivos. Ojo: lo que borras en la terminal no pasa por la papelera.
11. **Mira tu historial:**
    ```bash
    history
    ```

## Comprueba que funcionó
- Escribes `ls` y la carpeta `bitacora` ya no aparece.
- `history` muestra los comandos que corriste en este lab.
- Puedes explicar con tus palabras qué hacen `pwd`, `cd`, `ls` y `rm`.

## Reto extra (opcional)
Averigua cómo ver los archivos ocultos de tu carpeta personal. La opción es distinta en PowerShell que en Mac y Linux.

## Limpieza
Si hiciste el paso 10, no queda nada. No usaste AWS.

## Así lo pregunta el examen

**1.** Un equipo quiere automatizar la creación de recursos escribiendo comandos en scripts desde su terminal. ¿Qué debe usar?
- A. AWS Management Console
- B. AWS Command Line Interface (AWS CLI) ✅
- C. AWS Marketplace
- D. AWS Artifact

*Por qué:* la CLI permite manejar los servicios con comandos, y los comandos se pueden guardar en scripts. La consola es para hacer clics, Marketplace es una tienda de software de terceros y Artifact entrega informes de cumplimiento.

**2.** Una persona necesita correr comandos de AWS desde el navegador, ya autenticada con su usuario, sin instalar nada en su computador. ¿Qué servicio usa?
- A. AWS CloudShell ✅
- B. Amazon Lightsail
- C. AWS Config
- D. Amazon WorkSpaces

*Por qué:* CloudShell es una terminal en el navegador que ya trae la CLI y tus credenciales de la consola. Lightsail es para lanzar servidores sencillos, Config registra cambios de configuración y WorkSpaces da escritorios virtuales completos.
