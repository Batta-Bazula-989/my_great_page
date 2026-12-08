// About page and service pages, Spanish. Mirrors ./en.ts exactly (see ./types.ts).
import type { SitePages } from "./types";

const es: SitePages = {
  about: {
    navLabel: "Sobre mí",
    title: "Roman Zakharenko, especialista en automatización con IA",
    description:
      "Roman Zakharenko lleva TascaLab él solo: crea y mantiene automatizaciones de leads, CRM y soporte a precio fijo para equipos B2B pequeños, en sus herramientas.",
    eyebrow: "Sobre mí",
    h1: "Sobre Roman Zakharenko",
    intro:
      "Soy Roman Zakharenko, especialista en automatización con IA. TascaLab soy solo yo: defino el alcance, construyo y mantengo cada automatización yo mismo, a un precio fijo acordado antes de empezar. La mayor parte de mi trabajo es con equipos de ventas B2B, ecommerce y operaciones de logística, conectando el CRM, el helpdesk y las herramientas de outreach que ya usan.",
    sections: [
      {
        heading: "Qué construyo",
        blocks: [
          {
            type: "p",
            text: "Automatizo el trabajo repetitivo en torno a los leads, los registros del CRM y los tickets de soporte de equipos B2B pequeños:",
          },
          {
            type: "ul",
            items: [
              "Automatización de leads: leads de visitantes web, formularios y respuestas de outreach, clasificados con IA, puntuados según tu perfil de cliente ideal y registrados en tu CRM, con alertas para tu equipo.",
              "Integración del CRM: HubSpot o Attio conectado a herramientas de outreach, llamadas y enriquecimiento, para que las respuestas, las llamadas y las transcripciones lleguen al deal correcto.",
              "Automatización del soporte: bots de chat y de voz, enrutamiento y categorización de tickets e informes automatizados, conectados a Zendesk, Freshdesk o Jira.",
            ],
          },
          {
            type: "p",
            text: "Todo funciona dentro de las herramientas que ya usas. No le pido a nadie que cambie de CRM ni de helpdesk.",
          },
        ],
      },
      {
        heading: "Mi trayectoria",
        blocks: [
          {
            type: "p",
            text: "Yo mismo he trabajado en soporte: gestionaba tickets y preparaba informes a mano, así que sé qué partes del día de un equipo debería asumir la automatización y cuáles deben quedarse en manos de personas. Eso marca mi forma de construir. La automatización se encarga de la parte repetitiva y pasa el resto a tu equipo; no sustituye al equipo.",
          },
        ],
      },
      {
        heading: "Trabajos recientes",
        blocks: [
          {
            type: "ul",
            items: [
              "Gestión de respuestas de outreach: la IA clasifica cada respuesta de lemlist y la registra en el deal correcto en HubSpot y Attio, con alertas en Slack, para un equipo de ventas B2B que antes registraba las respuestas a mano.",
              "Scoring de visitantes web: cada empresa identificada se puntúa según el perfil de cliente ideal de mi cliente y se registra en HubSpot, con un resumen semanal ordenado por puntuación.",
              "Migración de plataforma de automatización: cuando la plataforma de automatización de un equipo anunció su cierre, migré más de 20 workflows en producción a n8n. Todo estaba en marcha antes de la fecha límite.",
            ],
          },
        ],
      },
      {
        heading: "Herramientas con las que trabajo",
        blocks: [
          {
            type: "ul",
            items: [
              "CRM y outreach: HubSpot, Attio, lemlist",
              "Helpdesks y chat de equipo: Zendesk, Freshdesk, Jira Service Management, Intercom, Slack",
              "Plataformas de automatización: n8n (autoalojado o en la nube) y Make",
              "IA: modelos de lenguaje como Claude, de Anthropic, para clasificar, puntuar y responder; Retell AI para bots de voz",
              "Canales de mensajería: WhatsApp, Telegram, Messenger e Instagram",
            ],
          },
        ],
      },
      {
        heading: "Cómo trabajo",
        blocks: [
          {
            type: "ul",
            items: [
              "Precio fijo, en un solo pago. El precio se acuerda después del Health Check gratuito, antes de empezar a trabajar. Sin iguala.",
              "Tus cuentas, tus datos. Por defecto, la automatización funciona en tus propias cuentas de CRM, helpdesk, automatización e IA, y todo es tuyo.",
              "Documentación completa y traspaso, para que tu equipo pueda mantener lo que construyo. Sin ataduras.",
              "Respuestas directas. Si algo no merece la pena automatizarlo, te lo diré.",
              "30 días de soporte tras el lanzamiento. Si algo falla en ese plazo, lo arreglo.",
            ],
          },
        ],
      },
      {
        heading: "Cómo escribo las guías",
        anchor: "how-i-write-the-guides",
        blocks: [
          {
            type: "p",
            text: "Los artículos de este sitio están pensados para los equipos para los que trabajo. Los investigo y redacto con IA (Claude, de Anthropic) a partir de la documentación de los propios proveedores, y leo y apruebo cada guía antes de publicarla. Cada dato sobre un proveedor, un precio o una norma lleva su fuente, que aparece al final del artículo, y cada artículo muestra la fecha en que se comprobaron sus datos por última vez. Los precios y los límites cambian, así que los vuelvo a comprobar y solo cambio esa fecha cuando lo he hecho. Todas las versiones del sitio en idiomas distintos del inglés, incluida esta, se traducen del inglés con IA, y cada guía traducida enlaza a su original en inglés.",
          },
        ],
      },
      {
        heading: "Reseñas que puedes comprobar",
        blocks: [
          {
            type: "p",
            text: "Los clientes que me contrataron a través de Upwork dejaron allí sus reseñas. Las cito palabra por palabra en la página de inicio y enlazo a mi perfil de Upwork, para que puedas comprobarlas tú mismo.",
          },
        ],
      },
    ],
  },
  services: {
    lead: {
      navLabel: "Automatización de leads",
      title: "Automatización de leads y scoring con IA en HubSpot y Attio",
      description:
        "Automatización de leads a precio fijo para equipos B2B pequeños: la IA clasifica y puntúa leads de tu web, formularios o lemlist y los envía a HubSpot o Attio.",
      eyebrow: "Automatización de leads",
      h1: "Automatización de leads y lead scoring con IA para HubSpot y Attio",
      intro:
        "Construyo automatizaciones de leads que toman los leads de una fuente, como los visitantes de tu web, un formulario o las respuestas de outreach, hacen que la IA clasifique y puntúe cada uno según tu perfil de cliente ideal y registran el resultado en HubSpot o Attio, con una alerta para tu equipo. El paquete Lead Capture & Scoring es un desarrollo a precio fijo ({{price:leadScoring}}, en un solo pago) que se entrega en 1–3 semanas.",
      sections: [
        {
          heading: "Qué se automatiza",
          blocks: [
            {
              type: "ul",
              items: [
                "Leads nuevos de una sola fuente: visitantes web identificados por empresa, un formulario o las respuestas a tus campañas de outreach.",
                "Clasificación con IA, para que cada respuesta reciba el mismo tipo de etiqueta: interesado, ahora no, persona equivocada.",
                "Una puntuación de encaje según tu perfil de cliente ideal: sector, tamaño de empresa, país, cargo o las herramientas que usa la empresa.",
                "El lead, su etiqueta y su puntuación, escritos en el registro correcto de HubSpot o Attio.",
                "Alertas por correo o Slack, para que la persona adecuada haga el seguimiento mientras el lead sigue caliente.",
              ],
            },
          ],
        },
        {
          heading: "¿Cómo funciona el lead scoring con IA?",
          blocks: [
            {
              type: "p",
              text: "Un lead score combina señales de encaje, es decir, quién es el lead comparado con tu perfil de cliente ideal, y señales de engagement, es decir, lo que hace el lead: respuestas, visitas, reuniones agendadas. HubSpot tiene su propia herramienta de lead scoring en Marketing Hub o Sales Hub Professional y Enterprise. Attio no tiene una herramienta de scoring dedicada, pero la puntuación puede guardarse en un atributo de número que rellene un workflow o la API o, en algunos planes, en un atributo de fórmula.",
            },
            {
              type: "p",
              text: "Cuando las señales que importan están fuera del CRM, como una respuesta de outreach o un registro de enriquecimiento, calculo la puntuación en la automatización y la escribo de vuelta en el CRM a través de la API. Un modelo de lenguaje lee la respuesta o el registro y lo etiqueta; las reglas de la puntuación son tuyas y se ponen por escrito antes del desarrollo.",
            },
          ],
        },
        {
          heading: "Qué necesitas antes de empezar",
          blocks: [
            {
              type: "ul",
              items: [
                "Acceso de administrador a tu CRM (HubSpot o Attio) y a la fuente de leads, como lemlist o tu herramienta de formularios.",
                "Tu perfil de cliente ideal en palabras sencillas: a quién vendes y a quién no.",
                "Un sitio para las alertas: un canal de Slack o una dirección de correo.",
                "Cuentas en un proveedor de IA y en una plataforma de automatización (n8n o Make) a nombre de tu empresa, para que la configuración sea tuya.",
              ],
            },
          ],
        },
        {
          heading: "Cuánto cuesta mantenerlo en marcha",
          blocks: [
            {
              type: "p",
              text: "El desarrollo se paga una vez. Los costes de funcionamiento los cobran los proveedores de las herramientas, no yo: el uso de IA, que tu proveedor de IA factura por token, y la plataforma de automatización, ya sea n8n autoalojado (software gratuito; el servidor lo pagas tú), n8n Cloud desde 20 €/mes o Make desde 9 $/mes (ambos con facturación anual). El informe de tu Health Check los estima para tu volumen.",
            },
          ],
        },
      ],
      faqs: [
        {
          q: "¿Necesito la herramienta de lead scoring de pago de HubSpot?",
          a: "No necesariamente. La herramienta de lead scoring de HubSpot requiere Marketing Hub o Sales Hub Professional o Enterprise. Una puntuación calculada fuera de HubSpot puede escribirse en una propiedad de contacto o de empresa a través de la API; en el Health Check comprobamos qué permite tu plan.",
        },
        {
          q: "¿Funciona con Attio?",
          a: "Sí. Attio no tiene una herramienta de scoring dedicada, así que la puntuación va en un atributo de número que escribe un workflow o la API. En los planes Pro, Enterprise y Ultra, un atributo de fórmula también puede sumar los puntos automáticamente.",
        },
        {
          q: "¿Qué fuentes de leads puedes conectar?",
          a: "Una fuente por cada paquete Lead Capture & Scoring, como los visitantes web identificados, un formulario o las respuestas a campañas de lemlist. Casi seguro que se puede conectar cualquier herramienta con API o webhooks; confirmo la tuya en el Health Check.",
        },
        {
          q: "¿Qué pasa con los datos personales de los leads y las respuestas?",
          a: "Por defecto, todo funciona en tus propias cuentas de CRM, automatización e IA, así que los datos se quedan en sistemas que controlas tú. Si alojo yo parte de la automatización, firmamos un contrato de encargo del tratamiento (art. 28 del RGPD) antes de tratar ningún dato personal.",
        },
      ],
    },
    crm: {
      navLabel: "Automatización del CRM",
      title: "Automatización e integraciones de CRM: HubSpot y Attio",
      description:
        "Integración CRM a precio fijo para equipos B2B pequeños: HubSpot o Attio conectado a outreach, llamadas y enriquecimiento, con la actividad en el deal correcto.",
      eyebrow: "Integración y automatización del CRM",
      h1: "Automatización e integraciones de CRM para HubSpot y Attio",
      intro:
        "Conecto tu CRM, HubSpot o Attio, con las herramientas que lo rodean: outreach, llamadas y enriquecimiento. Las respuestas, las llamadas y las transcripciones se registran automáticamente en los registros correctos, con gestión de errores y alertas. El paquete CRM Integration conecta dos herramientas por {{price:crmIntegration}}, en un solo pago; los trabajos más grandes, como migrar workflows entre plataformas de automatización, se presupuestan como Custom Automation.",
      sections: [
        {
          heading: "Qué se automatiza",
          blocks: [
            {
              type: "ul",
              items: [
                "Respuestas de outreach, por ejemplo de lemlist, registradas en el contacto y el deal correctos.",
                "Llamadas y transcripciones de tu herramienta de llamadas, adjuntadas al deal al que pertenecen.",
                "Datos de enriquecimiento escritos en los registros de empresas y contactos.",
                "Etapas y propiedades de los deals actualizadas cuando ocurre algo en otra herramienta.",
                "Migraciones de workflows entre plataformas de automatización, por ejemplo a n8n.",
              ],
            },
          ],
        },
        {
          heading: "HubSpot o Attio: ¿qué cambia en el desarrollo?",
          blocks: [
            {
              type: "p",
              text: "Ambos CRM tienen API y webhooks, así que el patrón es el mismo: un evento en una herramienta inicia un workflow que encuentra el registro correcto y escribe en él. Lo que cambia son los detalles. Los workflows de HubSpot que puedes usar dependen de tus Hubs y de sus ediciones, mientras que Attio mide sus workflows con créditos. Cuando la lógica necesita más de lo que permiten los workflows del propio CRM, construyo la integración en n8n o Make.",
            },
          ],
        },
        {
          heading: "Por qué fallan las integraciones y cómo las construyo",
          blocks: [
            {
              type: "p",
              text: "La mayoría de las integraciones rotas fallan en silencio: un webhook deja de dispararse, un token caduca o un registro no se puede asociar, y a menudo nadie se da cuenta del hueco. Cada desarrollo incluye gestión de errores y alertas, para que un fallo llegue a una persona, además de pruebas de casos límite antes del lanzamiento y documentación que tu equipo puede seguir.",
            },
          ],
        },
        {
          heading: "Cuánto cuesta mantenerlo en marcha",
          blocks: [
            {
              type: "p",
              text: "El desarrollo se paga una vez. Los costes de funcionamiento vienen de tu plataforma de automatización: n8n autoalojado (software gratuito; el servidor lo pagas tú), n8n Cloud desde 20 €/mes o Make desde 9 $/mes (ambos con facturación anual). No hay costes de IA salvo que la integración use IA para clasificar o resumir texto.",
            },
          ],
        },
      ],
      faqs: [
        {
          q: "¿Qué herramientas puedes conectar con HubSpot o Attio?",
          a: "Cualquier herramienta con API o webhooks, lo que cubre la mayoría de las herramientas de outreach, llamadas y enriquecimiento. Trae la lista a tu Health Check y te confirmo cada una.",
        },
        {
          q: "¿Tengo que cambiar de CRM?",
          a: "No. Trabajo con el CRM que ya usas. Si estás eligiendo entre HubSpot y Attio, mi comparativa de sus workflows, límites, API y webhooks es un buen punto de partida.",
        },
        {
          q: "¿Puedes migrar nuestros workflows de Zapier o Make a n8n?",
          a: "Sí. Las migraciones se presupuestan como Custom Automation ({{price:custom}}, precio fijo), porque el trabajo depende de cuántos workflows tengas. En un proyecto reciente migré más de 20 workflows en producción a n8n antes de que cerrara la plataforma anterior.",
        },
        {
          q: "¿De quién es la integración cuando terminas?",
          a: "Tuya. Funciona en tus propias cuentas, con documentación completa y traspaso, y 30 días de soporte tras el lanzamiento.",
        },
      ],
    },
    support: {
      navLabel: "Automatización del soporte",
      title: "Automatizar la atención al cliente: Zendesk, Freshdesk, Jira",
      description:
        "Automatización de la atención al cliente a precio fijo: bots de chat y voz con IA, enrutamiento de tickets e informes automáticos en Zendesk, Freshdesk o Jira.",
      eyebrow: "Automatización del soporte",
      h1: "Automatización de la atención al cliente para Zendesk, Freshdesk y Jira",
      intro:
        "Automatizo la parte repetitiva de la atención al cliente: bots de chat y de voz que responden las preguntas y las llamadas habituales, tickets enrutados, etiquetados y priorizados en cuanto llegan, e informes enviados según un calendario, todo conectado a tu helpdesk. El paquete Support Automation cuesta {{price:supportAutomation}}, en un solo pago, según lo que incluya.",
      sections: [
        {
          heading: "Qué se automatiza",
          blocks: [
            {
              type: "ul",
              items: [
                "Bots de chat en tu web, WhatsApp, Telegram, Messenger o Instagram que responden las preguntas habituales, recogen los datos del cliente y pasan el resto a tu equipo.",
                "Bots de voz que atienden las llamadas entrantes, hacen el triaje y las pasan a tu equipo con un traspaso limpio.",
                "Enrutamiento de tickets: la IA clasifica cada ticket nuevo por tema y urgencia, pone etiquetas y prioridad, y lo asigna al grupo correcto.",
                "Informes automatizados: las métricas de soporte que tu equipo saca a mano, enviadas por correo o a Slack según un calendario.",
              ],
            },
          ],
        },
        {
          heading: "¿Qué debe seguir en manos humanas?",
          blocks: [
            {
              type: "p",
              text: "La automatización se queda con la parte repetitiva; las personas, con el resto. Las solicitudes complejas, urgentes o delicadas pasan a tu equipo con los datos que el bot ya ha recogido, para que el cliente no tenga que repetirse. Acordamos las reglas de traspaso antes de que nada entre en funcionamiento.",
            },
          ],
        },
        {
          heading: "¿Con qué helpdesks y canales?",
          blocks: [
            {
              type: "p",
              text: "Construyo dentro de Zendesk, Freshdesk y Jira Service Management, y conecto otros helpdesks que tengan API o webhooks. Slack se encarga de las alertas internas y los escalados. Los bots funcionan en tu web y en WhatsApp, Telegram, Messenger o Instagram.",
            },
          ],
        },
        {
          heading: "Cuánto cuesta mantenerlo en marcha",
          blocks: [
            {
              type: "ul",
              items: [
                "Uso de IA, facturado por token por tu proveedor de IA, p. ej., Claude Haiku 5.5 desde 0,10 $ / 0,50 $ por millón de tokens de entrada / salida (precios oficiales de Anthropic, octubre de 2026).",
                "Plataforma de automatización: n8n autoalojado (software gratuito; el servidor lo pagas tú), n8n Cloud desde 20 €/mes o Make desde 9 $/mes (ambos con facturación anual).",
                "Solo bots de voz: tarifas por minuto de la plataforma de voz, p. ej., Retell AI desde 0,07 $ por minuto, más el modelo de IA y la línea telefónica.",
                "Solo WhatsApp: desde el 1 de octubre de 2026, 1.000 mensajes de servicio gratis al mes por número de empresa; después, la tarifa por mensaje de Meta.",
              ],
            },
          ],
        },
        {
          heading: "He hecho este trabajo a mano",
          blocks: [
            {
              type: "p",
              text: "Yo mismo he trabajado en soporte, gestionando tickets y preparando informes a mano, así que sé qué frena a un equipo de soporte y para qué partes los clientes siguen queriendo a una persona.",
            },
          ],
        },
      ],
      faqs: [
        {
          q: "¿Un bot sustituirá a mi equipo de soporte?",
          a: "No. Responde las preguntas habituales y repetitivas y pasa todo lo demás a tu equipo. Si esperas que la IA sustituya a tu equipo, no soy la persona adecuada.",
        },
        {
          q: "¿Tengo que cambiar de helpdesk?",
          a: "No. La automatización se construye dentro del helpdesk que ya usas, como Zendesk, Freshdesk o Jira Service Management.",
        },
        {
          q: "¿Cómo se compara un desarrollo con un agente de IA que cobra por resolución?",
          a: "Los agentes de IA de los helpdesks suelen cobrarse por resolución, así que el coste crece con tu volumen; un desarrollo se paga una vez, más los costes de funcionamiento indicados arriba. Mi calculadora gratuita de coste de agentes de IA de soporte compara ambas opciones con tu volumen.",
        },
        {
          q: "¿Qué pasa después del lanzamiento?",
          a: "Se incluyen 30 días de soporte: si algo falla, lo arreglo. Recibes documentación para que tu equipo pueda mantener la automatización; el soporte continuado está disponible, pero es opcional.",
        },
      ],
    },
  },
};

export default es;
