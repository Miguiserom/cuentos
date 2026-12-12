/* AÑADIR UN CUENTO: copia un bloque {…} al final de la lista y cambia sus datos.
   id      -> en minúsculas, sin acentos ni espacios (usa guiones). Es también el nombre de su portada: portadas/<id>.jpg
   genero  -> si escribes uno nuevo, aparece solo en la barra superior
   min     -> minutos de lectura
   texto   -> un párrafo por línea, entre comillas, separados por comas */
const CUENTOS=[
{id:"las-tres-y-diez",titulo:"Las tres y diez",genero:"Terror",min:1,texto:[
"Cuando compramos la casa, todos los relojes estaban parados a las tres y diez. Pensé que era una manía de los antiguos dueños.",
"Cambié las pilas. A la mañana siguiente, otra vez las tres y diez.",
"La tercera noche me despertó un sonido, tic, tic, tic, cerca de la puerta. Salí al pasillo con el corazón en la garganta. Mi reloj de pulsera, el único que funcionaba, marcaba las tres y nueve.",
"Esperé sin respirar. A las tres y diez el tic se detuvo, y desde lo alto de la escalera una voz de niña susurró:",
"—Gracias por quedarte quieto. Ahora ya puedes jugar con nosotros."]},
{id:"notas-en-el-margen",titulo:"Notas en el margen",genero:"Amor",min:1,texto:[
"Encontré el libro en la biblioteca, en el estante de poesía. En la página 43, alguien había subrayado un verso y escrito al margen, a lápiz: «Si lees esto, dime qué te parece».",
"Contesté al lado: «Que quien lo subrayó tiene buen gusto».",
"Durante meses, el libro fue nuestro buzón. Hablábamos de lluvia, de gatos, de películas malas. Nunca firmamos.",
"El último día de curso dejé una nota distinta: «Estaré en la mesa del fondo a las seis, con este libro bajo el brazo».",
"A las seis menos un minuto, alguien se sentó frente a mí, sonrió y abrió el libro por la página 43."]},
{id:"el-mapa-sin-lugar",titulo:"El mapa sin lugar",genero:"Aventura",min:1,texto:[
"Mi abuelo me dejó en herencia un mapa y una brújula rota. En el mapa había una montaña, un río, un bosque y una cruz roja en medio de un espacio en blanco.",
"Salí un martes. Crucé la montaña, seguí el río y dormí en el bosque. Al tercer día llegué al espacio en blanco: no había nada, solo hierba alta y viento.",
"Estaba a punto de volverme cuando vi, a mis pies, una pequeña caja de hojalata. Dentro había una libreta con la letra de mi abuelo: «Si has llegado hasta aquí, ya has encontrado lo que yo encontré. Ahora dibuja tú el siguiente mapa».",
"Saqué un lápiz y empecé a dibujar."]},
{id:"la-llamada",titulo:"La llamada",genero:"Ciencia ficción",min:1,texto:[
"Llevaba once años siendo, según mis cálculos, la única persona de la Tierra. Hablaba con las plantas y puntuaba los atardeceres.",
"Por eso, cuando el teléfono de la gasolinera sonó, dejé caer la lata de conserva.",
"—¿Hola? —dije. Silencio. Luego una voz cansada, lejanísima, con varios segundos de retraso entre palabra y palabra.",
"—Hola. Soy la estación orbital. Llevamos once años preguntándonos si quedaba alguien ahí abajo.",
"Me senté en el suelo y me eché a reír. Después, a llorar. Después le pregunté si les quedaba sitio."]},
{id:"el-zorro-y-el-eco",titulo:"El zorro y el eco",genero:"Fábula",min:1,texto:[
"Un zorro presumía de tener la lengua más lista del bosque. Mentía por gusto: decía que había visto un lobo en el río, que el roble daba miel, que la luna se había caído.",
"Un día, de tanto andar, se perdió en una cueva. Gritó: «¡Socorro!». Y el eco le respondió: «¡Socorro!».",
"Gritó otra vez, más fuerte, y volvió a oír su propia voz. Entendió entonces que nadie más iba a contestarle, porque nadie creía ya nada de lo que salía de su boca.",
"Tuvo que salir solo, a tientas, pegado a la pared. Y desde aquel día, cuando el zorro habla, el bosque lo escucha, porque solo dice lo que ha visto.",
"Moral: quien miente mucho acaba hablando solo."]},
{id:"la-carta",titulo:"La carta",genero:"Misterio",min:1,texto:[
"La carta llegó un lunes, sin remitente ni sello. Dentro, una sola hoja escrita a máquina: «A las 8:15 derramarás el café. A las 11:40 verás un gato blanco. A las 18:02 sonará un teléfono que no podrás contestar».",
"Me reí. A las 8:15 derramé el café. Casualidad, pensé.",
"A las 11:40, un gato blanco cruzó la calle. A las 18:02, el teléfono de la cocina sonó dos veces y se calló antes de que llegara.",
"Esa noche, con las manos temblando, volví a mirar la hoja. Debajo de la última línea había una frase que antes no estaba, escrita a mano y todavía húmeda: «Ahora date la vuelta»."]},
{id:"el-fantasma-torpe",titulo:"El fantasma torpe",genero:"Humor",min:1,texto:[
"Gerardo llevaba trescientos años en el castillo y no había asustado a nadie. Arrastraba cadenas, pero se tropezaba con ellas. Aullaba, pero le salía un estornudo.",
"Una noche llegó una familia de turistas con una cámara. Gerardo respiró hondo, se elevó, abrió los brazos y gritó: «¡UUUH!».",
"—Qué simpático —dijo la niña—. ¿Te importa salir en la foto?",
"Desde entonces es la atracción más famosa del castillo. Cobra entrada. Sigue sin dar miedo, pero ha ganado más que todos los fantasmas de la región juntos."]},
{id:"la-dragona-bibliotecaria",titulo:"La dragona bibliotecaria",genero:"Fantasía",min:1,texto:[
"En la biblioteca de Valdemar trabajaba Brasa, una dragona de escamas verdes que no echaba fuego desde que había aprendido a leer. «Los libros arden demasiado bien», decía.",
"Su trabajo era sencillo: ordenar estantes, recomendar novelas y callar a los lectores ruidosos con una mirada humeante.",
"Una tarde entró un caballero con una espada enorme. —Vengo a matar al dragón —anunció.",
"—Primero hay que sacar el carnet —respondió Brasa, sin levantar la vista—. Y devolver los libros atrasados.",
"El caballero salió una hora después con tres novelas prestadas. Nunca volvió a hablar de matar a nadie, pero devolvió los libros siempre a tiempo."]},
{id:"el-huerto-de-la-abuela",titulo:"El huerto de la abuela",genero:"Drama",min:1,texto:[
"Cada primavera la abuela plantaba tomates en el mismo rincón del huerto, aunque el suelo era duro y casi nunca daban fruto.",
"—¿Por qué insistes? —le pregunté un día.",
"Se limpió las manos en el delantal. —Tu abuelo plantó aquí el primero, el año que nos casamos. Salió mal. Plantó otro. Salió peor. Pero cada verano nos sentábamos a mirar el hueco, y nos reíamos.",
"La abuela se fue en invierno. En primavera planté yo los tomates, en el mismo rincón, y me senté a mirar el hueco.",
"Este año, entre las hojas, ha salido uno. Pequeño, torcido y rojo como un grito."]},
{id:"la-palabra-cambiada",titulo:"La palabra cambiada",genero:"Histórico",min:1,texto:[
"En el año 1243, fray Anselmo copiaba un salmo en el scriptorium del monasterio. Tenía sesenta años, los dedos entumecidos y una letra que ya no obedecía.",
"Al llegar a una frase, dudó. El original decía «temblarán los pueblos». Pero él había visto temblar a los pueblos: de hambre, de guerra, de peste. Mojó la pluma y escribió «cantarán los pueblos».",
"Nadie lo notó. El códice se copió, se vendió, se perdió y se volvió a copiar. Setecientos años después, un niño lo leyó en voz alta en una biblioteca, y alguien de la sala sonrió.",
"Fue la única palabra que fray Anselmo cambió en toda su vida. Y quizá fue la que más importó."]}
];
