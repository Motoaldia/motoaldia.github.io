# Publicaciones en redes de MotoAlDía

`posts.json` es la cola: un post por día (`fecha` en hora de Madrid). El workflow
`Difundir MotoAlDía` publica el del día a las 19:17 con una tarjeta de imagen
(`tarjeta.html`). Si un día no tiene post, ese día no se publica nada.

## Campos
- `url`: página de motoaldia.es a la que lleva (guía, ficha de moto, la app o `/?jugar=1`).
- `titular`: lo que se lee en grande en la imagen. Máx. ~40 caracteres, pregunta o gancho.
- `subtitulo`: una línea con el dato clave. Máx. ~65 caracteres.
- `texto`: el post. Máx. 230 caracteres contando las etiquetas (Bluesky corta en 300).
- `etiquetas`: 2 o 3, sin `#`.

## Cómo es un buen post
- Empieza con un gancho: una pregunta, un error típico o un reto. Nada de copiar la descripción de la página.
- Da un dato útil y concreto en el propio post (que sirva aunque no hagan clic).
- Habla como un motero: cercano, sin sonar a anuncio. Un emoji o dos, no más.
- Termina invitando a hacer algo: leer la guía, responder, contar su récord del juego.
- Alterna temas: guías, fichas de motos populares, el minijuego y la app. No repitas la misma página en menos de 10 días.
- Aprovecha el calendario (frío, lluvia, puentes, operaciones salida, Navidad, primavera).
- Solo datos que estén en la página enlazada (ya verificados). Nada de multas ni importes inventados.
- Nunca el modo gore del juego (lo quitó el dueño).
