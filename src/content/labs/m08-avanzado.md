---
modulo: 8
nivel: avanzado
titulo: "Habla con un modelo de IA en Amazon Bedrock (y cuéntale los tokens)"
servicios: [Amazon Bedrock]
dominio_examen: "3 Tecnología y servicios en la nube (servicios de IA y aprendizaje automático)"
tiempo: "35 min"
costo: "menos de 0,05 USD (se cobra por tokens; un modelo pequeño cuesta centavos por millón)"
olvidado_un_mes: "0 USD (no queda nada prendido)"
creditos: "Amazon Bedrock (+20 USD)"
verificado: "2026-11-10 contra la documentación de AWS; falta recorrer las pantallas y confirmar precios en la página de Bedrock"
beta: true
---
**La misión:** usar un modelo de IA generativa desde la consola de AWS, entender qué te cobran (tokens), mover sus perillas y pillarlo inventando algo. De paso, ganas 20 USD de créditos.

## Para qué te sirve
La IA generativa ya entra en el CLF-C02: tienes que saber qué es Bedrock, en qué se diferencia de SageMaker y cómo se cobra. Y en el trabajo, "¿podemos usar IA con nuestros datos en AWS?" es la pregunta de moda. Aquí lo tocas sin escribir código.

## Antes de empezar
- Tu usuario admin, en us-east-1.
- Costo: centavos. Bedrock cobra por uso: los tokens que mandas (entrada) y los que el modelo responde (salida). No hay nada que quede prendido.
- Para que cuente la actividad de créditos, entra desde el recuadro **Explora AWS** de la página de inicio de la consola y elige la de Bedrock.

## Paso a paso

**Elegir el modelo**

1. **Desde Explora AWS, abre la actividad de Amazon Bedrock.** Te lleva a la consola de Bedrock.
2. **Mira el catálogo de modelos.** Hay modelos de Amazon y de otras empresas. Los modelos sin servidor ya vienen habilitados; no tienes que pedir acceso uno por uno.
   > Los modelos de Anthropic (Claude) piden llenar un formulario de caso de uso la primera vez. Para este lab no hace falta: usa uno de Amazon.
3. **Abre el área de pruebas (playground) de chat** y elige un modelo **Amazon Nova** pequeño: Nova Micro o Nova Lite. Son de los más baratos.

**Tu primera conversación**

4. **Escribe este prompt:**
   ```
   Explícale a alguien que estudia para AWS Cloud Practitioner el modelo de
   responsabilidad compartida en 3 viñetas cortas, con un ejemplo de cada lado.
   ```
5. **Lee la respuesta con ojo crítico.** ¿Está bien según lo que viste en el curso?
6. **Mira las métricas del modelo** debajo de la respuesta: tokens de entrada, tokens de salida y latencia. Anótalos.
   > Un token es un pedazo de palabra. En español, más o menos 3 o 4 caracteres. Con precios de Nova Micro (unos centavos por millón de tokens), esta respuesta te costó mucho menos de un centavo.

**Mover las perillas**

7. **Abre la configuración del modelo.** Baja la longitud máxima de respuesta a unos 100 tokens y repite el prompt. La respuesta se corta: así controlas el costo.
8. **Juega con la temperatura.** Ponla en 0 y repite el mismo prompt dos veces: las respuestas salen casi iguales. Súbela a 1 y repite: cambian más.
   > Temperatura baja: respuestas predecibles (resúmenes, datos). Alta: más creativas (ideas, textos).

**Pillarlo inventando**

9. **Pregúntale algo que no puede saber:**
   ```
   ¿Cuántos estudiantes de DiveLearn aprobaron el examen CLF-C02 en 2026?
   ```
10. **Mira qué hace.** Puede decir que no sabe o puede inventar un número con total seguridad. Eso último se llama alucinación.
    > Por eso las empresas conectan el modelo a sus propios documentos (RAG, con las bases de conocimiento de Bedrock) y siempre revisan lo que responde.

**Cobrar los créditos**

11. **Vuelve a la página de inicio de la consola.** En Explora AWS, la actividad de Bedrock debe aparecer completa.
12. **Billing and Cost Management → Créditos.** Los 20 USD pueden tardar unos minutos en aparecer.

## Comprueba que funcionó
- Tienes anotados los tokens de entrada y de salida de tu primer prompt.
- Viste la diferencia entre temperatura 0 y 1.
- La actividad de Bedrock aparece completa y los créditos suben 20 USD.

## Reto extra (opcional)
Usa el modo de comparar del playground con dos modelos distintos y el mismo prompt. Compara calidad, tokens y latencia. Con la página de precios de Bedrock, calcula cuánto costarían 10.000 respuestas como esa con cada modelo.

## Limpieza
No hay nada que borrar: el playground no deja recursos prendidos y solo cobra por cada prompt.

Lo que **no** debes hacer: comprar rendimiento aprovisionado (Provisioned Throughput) ni crear bases de conocimiento con un almacén de vectores. Esos sí cobran por hora aunque no los uses.

Para comprobar: en Billing and Cost Management → Facturas, en unas horas el cargo de Bedrock debe ser de centavos (y descontado de tus créditos).

## Así lo pregunta el examen

**1.** Una empresa quiere crear una aplicación de IA generativa usando modelos fundacionales de varios proveedores a través de una API, sin administrar servidores ni entrenar modelos. ¿Qué servicio debe usar?
- A. Amazon SageMaker AI
- B. Amazon Bedrock ✅
- C. Amazon Comprehend
- D. Amazon Rekognition

*Por qué:* Bedrock da acceso a modelos fundacionales de Amazon y de otras empresas por API, totalmente administrado. SageMaker AI es para construir, entrenar y desplegar tus propios modelos de aprendizaje automático. Comprehend analiza texto (sentimiento, entidades) y Rekognition analiza imágenes y video; no son para crear apps de IA generativa con varios modelos.

**2.** ¿Cómo se cobra normalmente el uso bajo demanda de un modelo de texto en Amazon Bedrock?
- A. Por hora de servidor encendido.
- B. Por la cantidad de tokens de entrada y de salida procesados. ✅
- C. Una tarifa fija mensual por cada modelo habilitado.
- D. Por la cantidad de usuarios IAM que lo usan.

*Por qué:* bajo demanda pagas por lo que procesas: tokens de entrada y de salida, cada uno con su precio. El cobro por hora es el del rendimiento aprovisionado, no el bajo demanda. Habilitar un modelo no cuesta, y los usuarios IAM no tienen nada que ver con el precio.
