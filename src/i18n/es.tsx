import { Link } from 'react-router-dom'
import {
  byokLimits,
  cheapestEur,
  cheapestStars,
  plans,
  questionsFor,
  retention,
  soloOnSale,
  soloPlans,
  soloReleaseDays,
  trial,
} from '../data/plans.ts'
import { links, modsShipped } from '../data/site.ts'
import { count, eur, usd } from './format.ts'
import type { Copy } from './types.ts'

export const es: Copy = {
  htmlLang: 'es',
  meta: {
    title: 'Allay: un asistente con IA para tu servidor de Minecraft',
    description: modsShipped
      ? 'Un jugador escribe /ask y Allay responde según su partida: inventario, cofres, recetas, los plugins del servidor. Para Spigot, Paper, Fabric y NeoForge, alojado o propio.'
      : 'Un jugador escribe /ask y Allay responde según su partida: inventario, cofres, recetas, los plugins del servidor. Para Spigot y Paper, alojado o propio.',
  },
  ui: {
    skipToContent: 'Saltar al contenido',
    primaryNav: 'Principal',
    nav: {
      features: 'Funciones',
      pricing: 'Precios',
      install: 'Instalar',
      faq: 'Preguntas',
      media: 'Medios',
      wiki: 'Wiki',
    },
    menu: 'Menú',
    closeMenu: 'Cerrar el menú',
    theme: {
      system: 'Tema: el del sistema. Cambiar a claro',
      light: 'Tema: claro. Cambiar a oscuro',
      dark: 'Tema: oscuro. Seguir al sistema',
    },
    language: 'Idioma',
    github: 'Allay en GitHub',
    copy: 'Copiar',
    copied: 'Copiado',
    footer: {
      product: 'Allay',
      docs: 'Documentación',
      code: 'Código fuente',
      legal: 'Legal',
      privacy: 'Política de privacidad (en inglés)',
      terms: 'Condiciones del servicio (en inglés)',
      serverWiki: 'Wiki del servidor (en inglés)',
      pluginWiki: 'Wiki del plugin (en inglés)',
      releases: 'Versiones',
      madeBy: (
        <>
          Hecho por <a href={links.author}>Pavel Erokhin (mairwunnx)</a>. Licencia MIT.
        </>
      ),
      notMojang:
        'No es un producto oficial de Minecraft. No está aprobado por Mojang ni Microsoft ni asociado con ellos.',
      textures:
        'Los botones, las pestañas, las ventanas y las ranuras son texturas del propio Minecraft, ©\u00a0Mojang Studios.',
    },
  },
  hero: {
    title: 'Pregúntale a tu mundo lo que sea',
    lead: (
      <>
        Escribe <code>/ask</code> y Allay mira tu partida antes de responder.
      </>
    ),
    platforms: 'Allay {version} para Minecraft 26.3, en un servidor o en tu propio mundo.',
    manual: 'Leer el manual',
  },
  video: {
    label:
      'Allay responde: el estado sobre la barra rápida, las herramientas que usa y la respuesta',
    caption:
      'Mientras Allay trabaja, la línea sobre la barra rápida dice qué hace, y cada herramienta que usa deja una línea en el chat.',
    pause: 'Pausa',
    play: 'Reproducir',
  },
  features: {
    title: 'Mira antes de responder',
    lead: 'Allay lee el juego con herramientas que ejecuta el plugin, así que sus respuestas encajan con este jugador, este mundo y este servidor.',
    moments: [
      {
        ask: '¿cuál de mis espadas es mejor?',
        title: 'Respuestas desde la partida',
        body: 'Allay lee el inventario, el bloque al que apuntas, las estadísticas y los logros en vez de adivinar.',
        answer:
          'La de diamante con Filo V: 10 de daño por golpe, contra 8 de tu espada de netherita sin encantar.',
      },
      {
        ask: '¿cómo pongo una casa aquí?',
        title: 'Conoce este servidor',
        body: 'Los objetos de los mods, las recetas de los data packs, los plugins que de verdad tiene y los comandos que puedes usar aquí.',
        answer: 'Ponte donde la quieras y ejecuta /sethome. En este servidor lo da EssentialsX.',
        buttons: ['/sethome'],
      },
      {
        ask: '¿dónde dejé mi redstone?',
        title: 'Encuentra tus cosas y las ilumina',
        body: 'Cuenta un objeto en los cofres a menos de 32 bloques, y los cofres que lo guardan brillan solo para ti.',
        answer:
          'Hay 2 stacks en el cofre a la izquierda de tu horno y 14 más en el barril bajo la escalera. Te los he iluminado.',
        buttons: ['El camino'],
      },
      {
        ask: 'llévame a donde morí',
        title: 'El camino a cualquier sitio',
        body: 'La brújula y un rastro de partículas te llevan al punto donde moriste, a una aldea o a un amigo de la barra de localización.',
        answer:
          'Moriste a 230 bloques al noreste, en -120 64 410. La brújula apunta allí y el rastro te guía.',
      },
      {
        ask: 'funde todo mi oro en bruto por igual',
        title: 'Agentes que hacen las tareas',
        body: 'Ordenan cofres, funden, preparan pociones por tandas y fabrican en una mesa de verdad mientras juegas.',
        answer:
          'Un agente se encarga: 24 de oro en bruto en 3 hornos, 8 en cada uno, con 3 de carbón justos. Te aviso al terminar.',
      },
      {
        ask: '¿por qué no se abre mi puerta?',
        title: 'Redstone depurada',
        body: 'Allay lee la máquina que miras, y unas marcas rojas muestran dónde está el fallo.',
        answer:
          'El polvo pasa junto a la puerta en vez de entrar en ella. He marcado el bloque en rojo.',
      },
      {
        ask: 'recuerda que aquí hay un aldeano que vende flechas',
        title: 'Te recuerda a ti y tus lugares',
        body: `Hasta ${retention.memoryFacts} recuerdos por jugador, lugares guardados por dimensión, todo cifrado. /allay memory los muestra.`,
        answer: 'Recordado: un aldeano que vende flechas en -212 71 348.',
        buttons: ['El camino'],
      },
      {
        ask: 'busca una casa medieval con torre y ponla delante de mí',
        title: 'Construcciones con tus cofres',
        body: 'Construcciones de sus autores del catálogo de Allay: una vista previa que solo ves tú, y un constructor toma los bloques de tus cofres. Lo activa el dueño del servidor.',
        answer:
          'Aquí tienes Medieval House I de b333nja: 32×34×26, 5457 bloques. Está delante de ti.',
        buttons: ['Girar', 'Qué necesita', 'Construir'],
      },
      {
        ask: '¿cómo fabrico un faro?',
        title: 'Recetas en la ventana del juego',
        body: 'Las recetas de este servidor, también de mods y data packs, se abren en la mesa de trabajo del juego.',
        answer:
          'Cinco cristales, una estrella del Nether y tres obsidianas en una mesa de trabajo.',
        buttons: ['Receta'],
      },
      {
        ask: '¿cómo preparo visión nocturna?',
        title: 'Pociones paso a paso',
        body: 'Ingredientes, orden y qué alarga la poción, con la ventana de destilación para seguirla.',
        answer: 'Primero una poción rara, luego una zanahoria dorada. Con redstone dura 8 minutos.',
        buttons: ['Destilación'],
      },
      {
        ask: '¿quién vende Reparación cerca?',
        title: 'Aldeanos a tu alrededor',
        body: 'Allay lee los tratos de los aldeanos cercanos y te lleva al que necesitas.',
        answer: 'Un bibliotecario a 24 bloques al oeste vende Reparación por 32 esmeraldas.',
        buttons: ['Camino', 'Aldeanos'],
      },
      {
        ask: '¿en qué orden pongo los libros en mi espada?',
        title: 'Plan de yunque',
        body: 'El orden que cuesta menos niveles, con los libros que tienes.',
        answer: 'Primero Filo V y Botín III, luego Reparación: 21 niveles en total.',
        buttons: ['Yunque'],
      },
      {
        ask: 'pide a todos con educación 12 diamantes por mí',
        title: 'Escribe a otros por ti',
        body: 'Allay redacta el mensaje, y nada sale hasta que pulsas Enviar.',
        answer: '«¡Hola a todos! ¿Alguien me presta 12 diamantes? Los devuelvo mañana».',
        buttons: ['Enviar'],
      },
      {
        ask: '¿qué escribió? respóndele que no tengo diamantes',
        title: 'Lee el chat contigo',
        body: 'Allay lee las últimas 72 horas del chat tal como las viste: traduce, cuenta quién insultó más y redacta la respuesta en el idioma del otro jugador.',
        answer:
          'Notch escribió: «¿Alguien tiene diamantes?». Puedes responder: “Sorry, I’m out of diamonds”.',
        buttons: ['Responder'],
      },
      {
        ask: 'pon una meta: 64 diamantes',
        title: 'Metas con barra de jefe',
        body: 'Una barra arriba cuenta lo que llevas, y Allay recuerda tus metas.',
        answer: 'Meta puesta: 64 diamantes. Ya tienes 12.',
      },
      {
        ask: 'recuérdame en 10 minutos revisar el horno',
        title: 'Recordatorios',
        body: 'Un sonido y una línea en el chat, en 1 a 120 minutos.',
        answer: 'Te lo recuerdo a las 14:40.',
      },
      {
        ask: '¿esto es un chunk de slimes?',
        title: 'Conoce el chunk donde estás',
        body: 'Sus coordenadas, el archivo de región, los slimes y cuánto tiempo pasaron allí los jugadores.',
        answer: 'Sí, el chunk 9 7 es de slimes. Su archivo de región es r.0.0.mca.',
      },
      {
        ask: '¿cuándo llega la noche?',
        title: 'Ve la hora del mundo',
        body: 'El día del mundo, la hora y el tiempo llegan con cada pregunta.',
        answer: 'En unos 6 minutos: son las 16:30 del día 37, con el cielo despejado.',
      },
      {
        ask: 'ordena mi inventario, la espada primero',
        title: 'Inventario en orden',
        body: 'Pilas juntas y ordenadas, tus casillas fijadas en su sitio.',
        answer:
          'Listo: la espada en la primera casilla, luego las herramientas, los bloques al final.',
      },
      {
        ask: '¿dónde está la aldea más cercana?',
        title: 'Encuentra estructuras y biomas',
        body: 'Aldeas, templos, bosques de cerezos: dónde están y a qué distancia.',
        answer: 'Una aldea de llanura a 340 bloques al noreste, en 212 70 -310.',
        buttons: ['Camino', 'Copiar'],
      },
      {
        ask: '¿cuánta experiencia necesito para el nivel 30?',
        title: 'Números exactos',
        body: 'Las fórmulas del juego y cálculos exactos, no suposiciones.',
        answer: '1395 puntos de experiencia desde el nivel 0.',
      },
      {
        ask: '¿se va a romper mi pico?',
        title: 'Vigila tu equipo',
        body: 'La durabilidad de lo que llevas en la mano y puesto, y qué la mantendría.',
        answer: 'A tu pico de diamante le quedan 112 de 1561 usos. Reparación lo mantendría.',
      },
    ],
    example: 'Son ejemplos. Las respuestas dependen de la partida del jugador.',
    speaker: 'Allay',
    thinking: 'está pensando…',
    more: (
      <>
        Y hay más: un inventario ordenado, botones y ventanas, el yunque planificado, fuegos
        artificiales a tu gusto, objetivos y recordatorios, búsqueda en internet y cálculos exactos,
        cinco idiomas y Allay Room, el panel de administración.{' '}
        <Link to="/wiki/plugin/what-allay-can-do/">Todo lo que sabe hacer Allay (en inglés)</Link>
      </>
    ),
    pager: { previous: 'Escenarios anteriores', next: 'Más escenarios', page: '{page} / {pages}' },
  },
  shots: {
    title: 'Lo mejor de lo que ven los jugadores',
    lead: 'Capturas y vídeos de servidores con Allay.',
    items: [
      {
        file: 'answer',
        caption:
          'Los botones van dentro de la respuesta: la receta, el camino a la aldea, coordenadas para copiar, una nota, la siguiente pregunta.',
        alt: 'Respuesta de Allay en el chat con los botones Receta, Camino, Copiar, Recordar y Sí en el texto',
      },
      {
        file: 'chat',
        title: '¿Qué escribió?',
        caption:
          'Allay lee el chat, traduce el mensaje y te propone una respuesta en el idioma del otro jugador. Pulsa «Responder» y sale a tu nombre.',
        alt: 'Notch escribe en otro idioma, Allay lo traduce y propone una respuesta con un botón Responder, y la respuesta aparece en el chat a nombre del jugador',
      },
      {
        file: 'say',
        title: 'Un mensaje para los demás',
        caption:
          'Pide a Allay que escriba a los demás por ti. No sale nada hasta que pulsas «Enviar».',
        alt: 'Allay propone un mensaje educado con un botón Enviar, y el mensaje aparece en el chat a nombre del jugador',
      },
      {
        file: 'memory',
        caption:
          'Lo que Allay recuerda, en una ventana: lo fijado arriba, los lugares por distancia, etiquetas para filtrar.',
        alt: 'La ventana de memoria con etiquetas para filtrar, dos recuerdos fijados con una estrella y lugares marcados por tipo',
      },
      {
        file: 'consent',
        caption:
          'Antes de la primera pregunta, cada jugador lee qué envía y guarda Allay, y da su consentimiento.',
        alt: 'La ventana con el aviso de datos de Allay y los botones Acepto, No, gracias y Política de privacidad',
      },
      {
        file: 'trail',
        title: 'El camino a una aldea',
        caption:
          'Pide el camino y un rastro de partículas te lleva hasta allí, con una flecha arriba en la pantalla.',
        alt: 'Un rastro de pétalos de cerezo cruza un río hacia una aldea de sabana, y la barra de arriba dice Aldea, 100 bloques',
      },
      {
        file: 'chests',
        title: 'Dónde están tus cosas',
        caption:
          'Pregunta dónde está algo y los cofres que lo guardan brillan con una etiqueta, incluso bajo tierra.',
        alt: 'Tres cofres junto a un río brillan en amarillo con las etiquetas Diamante ×12, ×14 y ×8',
      },
      {
        file: 'build',
        title: 'Una casa con tus cofres',
        caption:
          'Pide una construcción con tus palabras, mueve su vista previa, mira lo que necesita y Allay la construye con tus cofres. Desactivado hasta que el dueño del servidor lo active.',
        alt: 'Una casa medieval con torre en una sabana; delante, los cofres de cuyos bloques se construyó',
      },
      {
        file: 'recipe',
        title: 'Una receta en la ventana del juego',
        caption:
          'El botón Receta abre la receta en la ventana del propio juego, con todo lo que pide.',
        alt: 'La ventana de receta de un faro: cristal, una estrella del Nether y obsidiana en una mesa de crafteo',
      },
      {
        file: 'memory-one',
        caption:
          'Cada recuerdo se abre con su lugar y sus etiquetas: mostrar el camino, fijarlo, editarlo u olvidarlo.',
        alt: 'Un recuerdo: la granja de hierro con sus etiquetas, lugar, distancia y los botones Mostrar el camino, Fijar, Editar y Olvidar',
      },
      {
        file: 'sort',
        title: 'Cofres en orden',
        caption:
          'Pide ordenar los cofres de alrededor: Allay muestra el plan sobre ellos y, con tu sí, cada cosa va a su sitio.',
        alt: 'Seis cofres revueltos, una etiqueta con su categoría sobre cada uno, y luego los mismos cofres ordenados',
      },
      {
        file: 'kitchen',
        title: 'Hornos, ahumadores y pociones a la vez',
        caption:
          'Una petición pone a trabajar varios agentes a la vez: los altos hornos funden, los ahumadores asan, los soportes preparan pociones y los lingotes se vuelven bloques en la mesa de trabajo. La espera va acelerada.',
        alt: 'Cofres con hierro, oro y carne en bruto, una fila de altos hornos, ahumadores y soportes de pociones trabajando, y en el inventario lingotes, filetes, bloques y pociones',
      },
    ],
    more: 'Ver todo en la galería',
  },
  gallery: {
    meta: {
      title: 'Capturas y vídeos – Allay',
      description:
        'Allay en el juego: respuestas, el camino a una aldea, cofres que brillan, recetas, memoria y una casa construida con los cofres de un jugador.',
    },
    title: 'Medios',
    lead: 'Cada captura y grabación de servidores con Allay, una a una.',
    previous: 'Anterior',
    next: 'Siguiente',
    position: '{index} de {total}',
    all: 'Todas las capturas y vídeos',
  },
  ask: {
    title: 'Tres comandos y un modo chat',
    lead: 'Allay responde en el idioma de la pregunta.',
    commands: [
      {
        command: '/ask <pregunta>',
        what: 'Una pregunta privada: solo tú ves la pregunta y la respuesta.',
      },
      {
        command: '/askall <pregunta>',
        what: 'Todos los conectados ven la pregunta y la respuesta, y tus amigos pueden seguir preguntando.',
      },
      {
        command: '/askx <qué hacer>',
        what: 'Allay convierte una petición en comandos y los ejecuta en tu nombre. Por defecto, solo operadores.',
      },
    ],
    chatTitle: 'Modo chat',
    chatLead: (
      <>
        <code>/allay chat</code> envía a Allay lo que escribes en el chat. El primer carácter decide
        adónde va cada línea:
      </>
    ),
    prefixes: [
      { input: '¿cómo encuentro netherita?', goes: 'A Allay, en privado, como /ask' },
      { input: '! dame un stack de antorchas', goes: 'A Allay como comandos, como /askx' },
      { input: '? ¿dónde está la aldea más cercana?', goes: 'A todos, como /askall' },
      { input: '~ ahora vuelvo', goes: 'Al chat normal' },
    ],
    youWrite: 'Escribes',
    itGoes: 'Va',
  },
  privacy: {
    title: 'Ayuda, nunca trampa',
    lead: (
      <>
        Allay ve lo que podría ver el jugador que pregunta. allay.chat cumple el RGPD, la LOPDGDD
        española, la COPPA y la CCPA/CPRA.
      </>
    ),
    items: [
      {
        title: 'Solo las cosas de quien pregunta',
        body: 'Los demás jugadores aparecen solo como los muestra la barra de localización: un nombre, una distancia, una dirección.',
      },
      {
        title: 'Sin objetos para jugadores normales',
        body: 'Las herramientas que dan objetos o teletransportan son solo para operadores, y el plugin lo comprueba tres veces.',
      },
      {
        title: 'Respeta protecciones e invisibilidad',
        body: 'Allay abre solo los contenedores que el jugador podría abrir y nunca delata a un jugador oculto con vanish.',
      },
      {
        title: 'Primero la edad y el consentimiento',
        body: 'Por debajo de la edad de consentimiento de su país, Allay no responde nada ni envía nada.',
      },
      {
        title: 'Guardado en la UE, sellado',
        body: 'En servidores de Helsinki, Finlandia. Las conversaciones y los recuerdos van sellados con AES-256-GCM.',
      },
      {
        title: 'El jugador controla sus datos',
        body: (
          <>
            <code>/allay privacy</code> muestra lo que se guarda, da un enlace de descarga de 24
            horas y lo borra.
          </>
        ),
      },
    ],
    more: (
      <>
        La <Link to="/privacy/">política de privacidad</Link> (en inglés) tiene todos los detalles,
        con <Link to="/privacy/#usa">una sección para residentes en EE. UU.</Link>
      </>
    ),
  },
  install: {
    title: 'Tres pasos hasta la primera respuesta',
    lead: (
      <>
        El plugin habla con el backend alojado en <code>allay.chat</code> desde el primer momento.
        También puedes montar el tuyo.
      </>
    ),
    steps: [
      {
        title: 'Copia el jar',
        body: (
          <>
            {modsShipped ? (
              <>
                Pon <code>allay-spigot.jar</code> en <code>plugins/</code> en Spigot o Paper, o el
                jar del mod en <code>mods/</code> en Fabric o NeoForge, y reinicia el servidor.
              </>
            ) : (
              <>
                Pon <code>allay-spigot.jar</code> en <code>plugins/</code> y reinicia el servidor.
              </>
            )}
          </>
        ),
      },
      {
        title: 'Elige quién paga',
        body: (
          <>
            Como operador, o en tu propio mundo, ejecuta <code>/allay link</code> para una
            suscripción, o pon tu propia clave de OpenRouter en <code>provider.byok</code> y ejecuta{' '}
            <code>/allay reload</code>.
          </>
        ),
      },
      {
        title: 'Pregunta',
        body: (
          <>
            Escribe <code>/ask ¿cómo fabrico un faro?</code> Si preguntas «¿qué sabes hacer?», Allay
            te lo explica.
          </>
        ),
      },
    ],
    download: {
      spigot: 'Descargar para Paper y Spigot',
      fabric: 'Descargar para Fabric',
      neoforge: 'Descargar para NeoForge',
    },
    latest: 'Última versión: {version}, para Minecraft 26.3',
    allReleases: 'Todas las versiones',
    dockerTitle: '¿Usas itzg/minecraft-server?',
    dockerLead: (
      <>
        Pasa a <code>PLUGINS</code>, o a <code>MODS</code> si es un mod, la dirección del jar en
        allay.chat y el contenedor descarga Allay solo.
      </>
    ),
    storesTitle: 'Dónde conseguirlo',
    storesNone: (
      <>
        Por ahora Allay está solo en GitHub. Llegarán páginas en Modrinth y Hangar. Hasta entonces,
        descarga el jar de las versiones.
      </>
    ),
    requirementsTitle: 'Necesitas',
    requirements: [
      ...(modsShipped
        ? [
            'Spigot o Paper 26.3, o un fork como Purpur; Fabric 26.3 con Fabric API; o NeoForge 26.3',
            'Java 25',
            'Opcional: GriefPrevention, PlaceholderAPI, Plan. En los mods: Flan, Open Parties and Claims, LuckPerms',
          ]
        : [
            'Spigot o Paper 26.3, o un fork como Purpur',
            'Java 25',
            'Opcional: GriefPrevention, PlaceholderAPI, Plan',
          ]),
    ],
  },
  pricing: {
    title: 'Pagas el modelo y nada más',
    lead: 'Cada respuesta cuesta dinero en el proveedor del modelo. Tu servidor elige quién paga.',
    routes: {
      trial: {
        name: 'Prueba',
        price: 'Gratis',
        line: `Un servidor nuevo recibe ${usd(trial.budget, 'es')} en costes del modelo durante ${trial.days} días con nuestra clave, unas ${questionsFor(trial.budget)} preguntas. Sin tarjeta y sin Telegram.`,
      },
      byok: {
        name: 'Tu propia clave',
        price: 'Gratis',
        line: (
          <>
            En allay.chat, con una clave de <a href={links.openRouter}>OpenRouter</a> o de cualquier
            API compatible con OpenAI: hasta {byokLimits.perMinute} preguntas por minuto,{' '}
            {count(byokLimits.perDay, 'es')} al día y {byokLimits.concurrent} a la vez.
          </>
        ),
      },
      hosted: {
        name: 'Suscripción',
        line: 'Nuestra clave y nuestros modelos. Pagas con tarjeta en allay.chat o con Telegram Stars.',
      },
      solo: {
        name: 'Solo',
        line: 'Para el mod en tu propio mundo: un jugador, menos límite y menos precio.',
      },
      self: {
        name: 'En tu servidor',
        price: 'Gratis',
        line: 'Allay Server con Docker junto a Minecraft: tu clave, sin licencia, sin límites.',
        cta: 'Montarlo tú mismo',
      },
    },
    from: 'desde',
    byCard: 'con tarjeta',
    serverTitle: 'Para un servidor',
    soloTitle: 'Solo, para tu propio mundo',
    tiers: { basic: 'Basic, con {model}', advanced: 'Advanced, con {model}' },
    plans: { week: 'Semana', month: 'Mes', year: 'Año' },
    period: '{days} días',
    renews: 'se renueva sola',
    renewsByCard: 'con tarjeta se renueva sola',
    budget: '{budget} en costes del modelo',
    budgetCapped: '{budget} en costes del modelo, como mucho {cap} cada 30 días',
    tiersNote:
      'Advanced responde con un modelo más potente. Las preguntas van al mejor nivel que aún tiene dinero, y la prueba usa Basic.',
    soloNote: `Un mundo individual o LAN con el mod para Fabric o NeoForge, sin trucos. Responde solo a ti; quien paga puede pasarla a otro jugador una vez cada ${soloReleaseDays} días.`,
    steps: [
      'Instala Allay: las preguntas funcionan enseguida, con la prueba',
      <>
        Ejecuta <code>/allay link</code> como operador o en tu propio mundo y abre el enlace
      </>,
      <>
        Paga con tarjeta en allay.chat o con Stars en <a href={links.bot}>@AllayChatBot</a>
      </>,
      <>
        Mira el plan y su límite en <code>/allay status</code>
      </>,
    ],
    cta: 'Instalar Allay',
    more: (
      <>
        ¿Necesitas límites más altos? Escribe a <a href={links.supportEmail}>support@allay.chat</a>{' '}
        o a <a href={links.authorTelegram}>@mairwunnx</a> en Telegram.
      </>
    ),
    how: [
      'El límite es dinero, no un número de preguntas: lo que de verdad cuestan las preguntas de tu servidor en el proveedor.',
      `Una pregunta con el modelo de hoy cuesta unos 0,005 $, así que un mes da para unas ${questionsFor(plans[1].budget)} preguntas.`,
      'Con tarjeta, Polar vende la suscripción como nuestro revendedor, con el IVA incluido, y la cancelas en el portal de cliente de Polar. Telegram solo hace falta para las Stars.',
    ],
  },
  pay: {
    meta: {
      title: 'Pagar Allay – Allay',
      description:
        'El plan de tu servidor en allay.chat: su límite, sus servidores y la suscripción con tarjeta o con Telegram Stars.',
    },
    loading: 'Allay está buscando tu servidor…',
    kind: { server: 'Licencia de servidor', solo: 'Licencia Solo, para un jugador' },
    unnamed: 'Un servidor sin nombre',
    state: {
      fresh: 'Aún no hay suscripción. La primera pregunta en el juego empieza la prueba gratis.',
      trialActive:
        'La prueba gratis está en marcha. Suscríbete para que Allay siga respondiendo cuando acabe.',
      trialEnded: 'La prueba gratis terminó. Suscríbete y Allay vuelve a responder al momento.',
      trialBusy:
        'Ahora mismo mucha gente está probando Allay y se acabaron las preguntas gratis. Vuelve dentro de {hours} h o suscríbete.',
      trialBusyLater:
        'Ahora mismo mucha gente está probando Allay y se acabaron las preguntas gratis. Suscríbete para empezar ya.',
      renews: 'Suscripción activa. Se renueva el {date}.',
      renewsStars: 'Suscripción activa. Se renueva con Telegram Stars el {date}.',
      active: 'Suscripción activa hasta el {date}.',
      cancelled: 'Suscripción activa hasta el {date}. Su renovación está cancelada.',
      granted: 'Allay responde hasta el {date}, sin suscripción.',
      ended: 'La suscripción terminó el {date}.',
      blocked:
        'Este servidor está bloqueado en allay.chat. Escribe a soporte si crees que es un error.',
    },
    limit: {
      label: 'Límite usado',
      used: '{percent}\u{a0}%',
      resets: 'Se vuelve a llenar el {date}',
      trialEnds: 'La prueba termina el {date}',
      tier: 'Las preguntas usan {tier}',
    },
    network: {
      title: '{count} servidores con esta licencia',
      note: 'Una suscripción cubre toda la red: sus servidores comparten un límite.',
      software: 'Software desconocido',
      lastSeen: 'Última pregunta el {date}',
    },
    plans: {
      title: 'Suscríbete',
      lead: 'Paga con tarjeta a través de Polar, la tienda que vende Allay. Cancela cuando quieras en el portal de Polar.',
      names: { week: 'Semana', month: 'Mes', year: 'Año' },
      tiers: { basic: 'Basic, con {model}', advanced: 'Advanced, con {model}' },
      tierNames: { basic: 'Basic', advanced: 'Advanced' },
      offers: 'Solo para este servidor',
      offerName: 'Oferta personal',
      was: 'en lugar de {price}',
      period: '{days} días',
      questions: 'Unas {questions} preguntas',
      capped: 'Como mucho {cap} de ellas cada 30 días',
      renewsMonth: 'Se renueva cada mes hasta que canceles',
      renewsYear: 'Se renueva cada año hasta que canceles',
      saving: 'El precio de {months} meses: {saving} menos que un año de meses',
      payCard: 'Pagar {price}',
      starsOnly: 'Solo con Telegram Stars',
      starsLine: 'Con Telegram Stars: {list}.',
      payStars: 'Pagar con Stars',
      none: 'Ahora no hay nada a la venta para esta licencia.',
    },
    promo: {
      summary: 'Tengo un código promocional',
      label: 'Código promocional',
      apply: 'Aplicar',
      remove: 'Quitar',
      applied:
        'Código {code} aplicado: los nuevos precios están en los planes que rebaja. El bot también lo recibe si pagas con Stars.',
      gift: 'Este código regala {days} días de {tier}.',
      redeem: 'Obtener',
      redeemed: 'Listo: los días ya están en este servidor.',
      problems: {
        unknown: 'Ese código no existe o ya no funciona.',
        not_started: 'Este código aún no funciona.',
        expired: 'Este código ha caducado.',
        used_up: 'Este código se ha agotado.',
        used: 'Este servidor ya usó este código.',
      },
      tooMany: 'Demasiados intentos. Vuelve a probar en {minutes} min.',
      failed: 'allay.chat no respondió. Prueba de nuevo en un minuto.',
    },
    checkout: {
      opening: 'Abriendo Polar…',
      unavailable: 'Este plan no se puede pagar con tarjeta ahora. Recarga la página.',
      tooMany: 'Demasiados intentos. Espera unos minutos y vuelve a probar.',
      failed: 'Polar no respondió. Prueba dentro de un minuto.',
    },
    waiting: {
      title: 'Pago recibido',
      body: 'Polar lo está confirmando. Esta página se actualiza sola.',
      slow: 'Tarda más de lo normal. Deja la página abierta o mira /allay status en el juego dentro de unos minutos.',
    },
    done: {
      title: 'Suscripción activa',
      steps: [
        'Allay vuelve a responder al momento, sin reiniciar.',
        <>
          <code>/allay status</code> muestra el plan y el límite.
        </>,
        'Polar te envía el recibo por correo. Guárdalo: su número de pedido mueve la suscripción si alguna vez pierdes license.key.',
      ],
      back: 'Volver al servidor',
    },
    manage: {
      title: 'Tu suscripción',
      portal: 'Abrir el portal de Polar',
      portalNote:
        'Allí cancelas o cambias la tarjeta. Polar te deja entrar con un código que llega al correo de quien pagó.',
      bot: 'Abrir @AllayChatBot',
      botNote: 'Esta suscripción se renueva con Telegram Stars. Detenla en el bot.',
    },
    solo: {
      title: 'El jugador',
      bound: 'Una licencia Solo responde a un jugador, el primero que preguntó.',
      free: 'La licencia espera a su jugador: se la queda el primero que pregunte.',
      release: 'Pasarla a otro jugador',
      released: 'Hecho. La licencia será del siguiente jugador que pregunte.',
      wait: 'Podrás pasarla de nuevo el {date}.',
      failed: 'No salió bien. Prueba dentro de un minuto.',
    },
    transfer: {
      summary: 'Ya tengo una suscripción',
      lead: '¿Perdiste license.key o reinstalaste el servidor? Mueve aquí tu suscripción con tarjeta con el correo y el número de pedido del recibo de Polar. La clave antigua deja de funcionar.',
      email: 'Correo',
      order: 'Número de pedido',
      orderHelp: 'Tal como aparece en el recibo de Polar.',
      submit: 'Mover la suscripción',
      notFound:
        'Ninguna suscripción con tarjeta coincide con este correo y este número de pedido. Revisa los dos en el recibo de Polar.',
      tooMany: 'Demasiados intentos. Prueba dentro de {minutes} min.',
      failed: 'Polar no respondió. Prueba dentro de un minuto.',
      done: 'La suscripción pasó a este servidor. La clave antigua ya no funciona.',
    },
    invalid: {
      title: 'Este enlace caducó',
      copy: 'Copiar /allay link',
      body: (
        <>
          Un enlace de pago dura 24 horas, y uno nuevo sustituye al anterior. Escribe{' '}
          <code>/allay link</code> en el juego para tener uno nuevo.
        </>
      ),
      front: 'Portada',
    },
    failed: {
      title: 'allay.chat no respondió',
      body: 'Puede que se esté reiniciando. Prueba dentro de un minuto.',
      retry: 'Reintentar',
    },
  },
  faq: {
    title: 'Lo que preguntan los dueños de servidores',
    items: [
      {
        question: '¿Dónde funciona Allay?',
        answer: modsShipped
          ? 'Como plugin en Spigot, Paper y sus forks, y como mod en Fabric y NeoForge 26.3, en un servidor dedicado o en tu propio mundo. Quien entra al servidor no necesita instalar nada.'
          : 'Como plugin en Spigot, Paper y sus forks. Quien entra al servidor no necesita instalar nada.',
      },
      {
        question: '¿Cuánto cuesta?',
        answer: (
          <>
            Nada en allay.chat con tu propia clave de IA. Un servidor nuevo prueba nuestros modelos
            gratis durante {trial.days} días. La suscripción para un servidor cuesta{' '}
            {eur(cheapestEur(plans), 'es')} al mes con tarjeta, o desde {cheapestStars(plans)} ⭐ a
            la semana con Stars
            {soloOnSale && (
              <>
                , y Solo, para el mod en tu propio mundo, desde {eur(cheapestEur(soloPlans), 'es')}{' '}
                o {cheapestStars(soloPlans)} ⭐
              </>
            )}
            . Tu propio backend es gratis. Mira los <Link to="/es/#pricing">precios</Link>.
          </>
        ),
      },
      {
        question: '¿Necesito mi propia clave de IA?',
        answer:
          'No. La suscripción funciona con la clave y el modelo de allay.chat. Con tu propia clave de OpenRouter u otra API compatible con OpenAI, pagas a su proveedor y eliges cualquier modelo que sepa usar herramientas.',
      },
      {
        question: '¿Se puede hacer trampa con él?',
        answer: (
          <>
            No. Las herramientas que dan objetos o cambian el mundo son solo para operadores, y se
            comprueba tres veces. Los agentes solo mueven las cosas del propio jugador y fabrican
            con ingredientes reales. El único regalo es <strong>[Tomar el libro]</strong>: un libro
            escrito con la respuesta larga de Allay, una vez.
          </>
        ),
      },
      {
        question: '¿Puede Allay delatar dónde están otros jugadores?',
        answer:
          'Solo lo que ya muestra la barra de localización de quien pregunta: un nombre, una distancia y una dirección. Quien se esconde de la barra, agachado, con una calabaza o invisible, se esconde también de Allay.',
      },
      {
        question: '¿Qué pasa con los datos de mis jugadores?',
        answer: (
          <>
            En allay.chat, antes de la primera pregunta, Allay muestra a cada jugador qué envía y
            qué guarda, le pregunta la edad y espera un sí. Después guarda la sesión{' '}
            {retention.sessionDays} días y hasta {retention.memoryFacts} datos y lugares, todo
            cifrado, hasta que el jugador lo borre con <code>/allay privacy</code>. La{' '}
            <Link to="/privacy/">política de privacidad</Link> (en inglés) tiene los detalles.
          </>
        ),
      },
      {
        question: '¿Puedo limitar lo que gastan los jugadores?',
        answer: (
          <>
            Sí. Un presupuesto mensual se reparte de forma justa entre los grupos de jugadores que
            das con permisos. Mira{' '}
            <Link to="/wiki/plugin/paying-for-the-model/#limits-per-player">Limits per player</Link>{' '}
            (en inglés).
          </>
        ),
      },
      {
        question: '¿Puedo alojarlo todo yo mismo?',
        answer: (
          <>
            Sí. Allay Server es de código abierto y funciona en Docker junto a Minecraft, sin pagos
            ni límites, y nada pasa por allay.chat. Mira{' '}
            <Link to="/es/#self-hosting">tu propio backend</Link>.
          </>
        ),
      },
      {
        question: '¿Qué idiomas habla?',
        answer:
          'Allay responde en el idioma de la pregunta. Sus botones, ventanas y mensajes vienen en inglés, ruso, español, portugués y alemán, según el país o el idioma del juego del jugador, o con /allay language.',
      },
    ],
  },
  closing: {
    title: 'Míralo en un servidor real',
    body: 'Allay funciona en Moonlands, un servidor de supervivencia difícil entre amigos. Entra y pregúntale algo.',
    cta: 'Visitar Moonlands',
    address: 'minecraft.mairwunnx.com',
  },
}
