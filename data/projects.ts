import { Project } from "@/types/project";

export const projects: Project[] = [
  {
    title: "Pulse",
    type: "Experiencia laboral",
    content:
      "✨ Pulse es una plataforma de analítica multitenant que permite a cada organización consultar las estadísticas de sus agentes conversacionales. Desarrollé el frontend de principio a fin, incluyendo el flujo de inicio de sesión y la integración con el backend para obtener y mostrar los datos de cada organización.<br/><br/>Un aspecto central del proyecto fue el desarrollo de los gráficos: diseñé e implementé visualizaciones personalizadas para presentar las métricas de forma clara e interactiva, utilizando Visx junto con utilidades de D3. También creé una librería propia de componentes reutilizables que da consistencia a la interfaz y facilita su evolución.<br/><br/>El frontend está desarrollado con Next.js, React y Tailwind CSS e incluye dashboards de analítica, gestión de usuarios, reportes y configuración del bot.",
    repository: "",
    deploy: "https://pulse.bebot.design",
    logo: "/brands/pulse.svg",
    techs: [
      {
        name: "Next.js",
        img: "/logos/next.svg",
      },
      {
        name: "Typescript",
        img: "/logos/typescript.png",
      },
      {
        name: "Tailwind",
        img: "/logos/tailwind.svg",
      },
      {
        name: "Framer Motion",
        img: "/logos/motion.svg",
      },
      {
        name: "Firebase hosting",
        img: "/logos/firebase.svg",
      },
      {
        name: "Visx",
        img: "/logos/visx.svg",
      },
      {
        name: "D3",
        img: "/logos/d3.png",
      },
      {
        name: "Nest",
        img: "/logos/nest.svg",
      },
      {
        name: "PostgreSQL",
        img: "/logos/postgre.svg",
      },
      {
        name: "API rest",
        img: "",
      },
      {
        name: "Server-side rendering (SSR)",
        img: "",
      },
    ],
    image: "/portadas/bebot.PNG",
    images: [
      "/portadas/pulse/portada.png",
      "/portadas/pulse/graphs.png",
      "/portadas/pulse/tutorial.png",
      "/portadas/pulse/resolution.png",
      "/portadas/pulse/graphs2.png",
      "/portadas/pulse/graphs3.png",
      "/portadas/pulse/leasing.png",
    ],
  },
  {
    title: "Libreria de componentes",
    type: "Experiencia laboral",
    content:
      "✨ Desarrollé una biblioteca de componentes de interfaz con React y TypeScript, lista para integrarse en aplicaciones web. Incluye alertas, avatares, acciones y estados del bot, botones, tarjetas, encabezados de chat, casillas de verificación, menús desplegables, carga de archivos, iconos, campos de entrada, etiquetas, enlaces, logos, modales, botones de opción, selectores, barras laterales, interruptores, tablas, pestañas, tags, notificaciones toast, tooltips, mensajes de usuario y componentes para representar turnos de conversación.<br /><br />Utilicé Storybook para documentar y mostrar ejemplos de los componentes, sus variantes y sus configuraciones. También preparé la biblioteca como un paquete reutilizable y la publiqué en GitHub Packages, para que pueda instalarse e integrarse en otros proyectos mediante tokens de acceso de GitHub.",
    repository: "",
    deploy: "",
    logo: "/brands/bebot2.svg",
    techs: [
      {
        name: "React",
        img: "/logos/react.svg",
      },
      {
        name: "React Storybook",
        img: "/logos/storybook.svg",
      },
      {
        name: "Github Packages",
        img: "/logos/github.svg",
      },
      {
        name: "Node Package Manager (NPM)",
        img: "/logos/npm.png",
      },
      {
        name: "Typescript",
        img: "/logos/typescript.png",
      },
      {
        name: "CSS",
        img: "/logos/css.svg",
      },
    ],
    image: "/portadas/bebot.PNG",
    images: [
      "/portadas/library/buttons.png",
      "/portadas/library/modal.png",
      "/portadas/library/sidebar.png",
      "/portadas/library/alerts.png",
      "/portadas/library/switchs.png",
      "/portadas/library/cards.png",
      "/portadas/library/dropdown.png",
    ],
  },
  {
    title: "BeBot Design 2026",
    type: "Experiencia laboral",
    content:
      "✨ Desarrollé el sitio web corporativo de BeBot sobre Next.js, creando una experiencia escalable, moderna y orientada a la conversión. Trabajé junto al equipo de diseño para llevar su propuesta visual a una arquitectura modular con componentes reutilizables, animaciones con Framer Motion y una interfaz responsive basada en Tailwind CSS, cuidando la consistencia visual y la experiencia de usuario en desktop y mobile.<br/><br/>También implementé el formulario de contacto con la integración de ClickUp y trabajé en optimizaciones técnicas como el renderizado del lado del servidor, el SEO, la indexación y el rendimiento. La plataforma cuenta con secciones para servicios, proyectos, equipo, blog y contacto, con una integración lista para producción mediante Firebase Hosting y App Hosting.",
    repository: "",
    deploy: "https://bebot.design/",
    logo: "/brands/bebot2.svg",
    techs: [
      {
        name: "Next.js",
        img: "/logos/next.svg",
      },
      {
        name: "Typescript",
        img: "/logos/typescript.png",
      },
      {
        name: "Clickup",
        img: "/logos/clickup.png",
      },
      {
        name: "Tailwind",
        img: "/logos/tailwind.svg",
      },
      {
        name: "Framer Motion",
        img: "/logos/motion.svg",
      },
      {
        name: "Cloud functions | Firebase",
        img: "/logos/firebase.svg",
      },
      {
        name: "Firebase hosting",
        img: "/logos/firebase.svg",
      },
      {
        name: "Server-side rendering (SSR)",
        img: "",
      },
    ],
    image: "/portadas/bebot.PNG",
    images: [
      "/portadas/bebot2026/bebot2026.mp4",
      "/portadas/bebot2026/proyectos.png",
      "/portadas/bebot2026/form.png",
      "/portadas/bebot2026/services.png",
      "/portadas/bebot2026/dispositivo.png",
      "/portadas/bebot2026/proyectos2.png",
      "/portadas/bebot2026/final.png",
    ],
  },
  {
    title: "BeBot Talent",
    type: "Experiencia laboral",
    content:
      "✨ Desarrollé la landing page de Talent Augmentation, una solución de BeBot para la incorporación flexible de profesionales especializados en UX, Producto, Conversational AI y tecnología. El sitio presenta el modelo de trabajo, sus beneficios, el proceso de integración y los perfiles disponibles, además de casos de clientes y un formulario de contacto protegido con reCAPTCHA.<br/><br/>La interfaz cuenta con una navegación dinámica, animaciones y transiciones con Framer Motion, secciones adaptadas a dispositivos móviles y escritorio, cambios de tema según la sección y contenido optimizado para posicionamiento web.",
    repository: "",
    deploy: "https://talent.bebot.design/",
    logo: "/brands/bebot.jpg",
    techs: [
      {
        name: "Next.js",
        img: "/logos/next.svg",
      },
      {
        name: "Typescript",
        img: "/logos/typescript.png",
      },
      {
        name: "Tailwind",
        img: "/logos/tailwind.svg",
      },
      {
        name: "Framer Motion",
        img: "/logos/motion.svg",
      },
      {
        name: "Cloud functions | Firebase",
        img: "/logos/firebase.svg",
      },
      {
        name: "Server-side rendering (SSR)",
        img: "",
      },
    ],
    image: "/portadas/bebot.PNG",
    images: [
      "/portadas/talent/video.mp4",
      "/portadas/talent/cards.png",
      "/portadas/talent/form.png",
      "/portadas/talent/list.png",
      "/portadas/talent/talent.png",
    ],
  },
  {
    title: "CUX Academy",
    type: "Experiencia laboral",
    logo: "/brands/Iso.png",
    content:
      "✨ Realice una landing page para BeBot en la cual me encargue de implementar un chatbot creado con Voiceflow, optimizando la integración y garantizando un flujo conversacional fluido. Para enriquecer la experiencia de usuario, desarrollé animaciones complejas con Framer Motion y diseñé la interfaz con Tailwind CSS, logrando un sistema escalable y consistente.<br/><br/>🧪 Realicé el deploy estático en producción vía FTP, asegurando estabilidad y disponibilidad. Además, integré un script de Octopus para la gestión de suscripciones e implementé estados globales con Zustand para un control eficiente de la aplicación.",
    repository: "",
    deploy: "https://www.cux.academy/",
    techs: [
      {
        name: "Next.js",
        img: "/logos/next.svg",
      },
      {
        name: "Typescript",
        img: "/logos/typescript.png",
      },
      {
        name: "Tailwind",
        img: "/logos/tailwind.svg",
      },
      {
        name: "CSS",
        img: "/logos/css.svg",
      },
      {
        name: "Framer Motion",
        img: "/logos/motion.svg",
      },
      {
        name: "Voiceflow",
        img: "/logos/voiceflow.png",
      },
      {
        name: "Zustand",
        img: "/logos/zustand.svg",
      },
      {
        name: "Server-side rendering (SSR)",
        img: "",
      },
      {
        name: "Octopus",
        img: "",
      },
      {
        name: "FTP",
        img: "",
      },
    ],
    image: "/portadas/cux.png",
    images: [
      "/portadas/cux/hero.png",
      "/portadas/cux/shapes.mp4",
      "/portadas/cux/courses.png",
      "/portadas/cux/trainingVideo.mp4",
      "/portadas/cux/highlight.png",
      "/portadas/cux/training.png",
    ],
  },
  {
    title: "BeBot Design | Previous version",
    type: "Experiencia laboral",
    content:
      "✨ Implementé Next-intl para la internacionalización (i18n) en múltiples idiomas y apliqué renderizado del lado del servidor (SSR) para optimizar la performance y el SEO. Desarrollé animaciones complejas con Framer Motion y diseñé la interfaz con Tailwind CSS, logrando un sistema escalable, consistente y orientado a la experiencia del usuario.<br/><br/>🧪 Llevé a cabo tareas de optimización SEO técnico, identificando y resolviendo problemas de indexación y rendimiento. Finalmente, realicé el deploy con Firebase Hosting y Functions, asegurando estabilidad y disponibilidad en producción.",
    repository: "",
    deploy: "https://bebot.design/",
    logo: "/brands/bebot.jpg",
    techs: [
      {
        name: "Next.js",
        img: "/logos/next.svg",
      },
      {
        name: "Typescript",
        img: "/logos/typescript.png",
      },
      {
        name: "Javascript",
        img: "/logos/javascript.png",
      },
      {
        name: "Tailwind",
        img: "/logos/tailwind.svg",
      },
      {
        name: "Shadcn",
        img: "/logos/shadcn.webp",
      },
      {
        name: "CSS",
        img: "/logos/css.svg",
      },
      {
        name: "Framer Motion",
        img: "/logos/motion.svg",
      },
      {
        name: "Cloud functions | Firebase",
        img: "/logos/firebase.svg",
      },
      {
        name: "Firebase hosting",
        img: "/logos/firebase.svg",
      },
      {
        name: "i18n",
        img: "/logos/i18n.png",
      },
      {
        name: "Server-side rendering (SSR)",
        img: "",
      },
    ],
    image: "/portadas/bebot.PNG",
    images: [
      "/portadas/bebot/bebot.PNG",
      "/portadas/bebot/training.mp4",
      "/portadas/bebot/blog.png",
      "/portadas/bebot/people.mp4",
      "/portadas/bebot/cards.png",
      "/portadas/bebot/contact.png",
      "/portadas/bebot/tab.png",
    ],
  },
  {
    title: "Chatbot",
    type: "Proyecto",
    content:
      "✨ Chatbot interactivo que implementa el modelo LLM Gemini de Google para generar respuestas contextuales e inteligentes en tiempo real. Presenta animaciones de carga, detección dinámica de mensajes y una experiencia de conversación fluida con el asistente virtual.",
    repository: "https://github.com/FedeCodeLab/chatbot",
    deploy: "https://chatbot-fedecodelab.vercel.app/",
    techs: [
      {
        name: "Javascript",
        img: "/logos/javascript.png",
      },
      {
        name: "HTML",
        img: "/logos/html.svg",
      },
      {
        name: "CSS",
        img: "/logos/css.svg",
      },
      {
        name: "Gemini",
        img: "/logos/gemini.png",
      },
      {
        name: "Vercel",
        img: "/logos/vercel2.png",
      },
      {
        name: "LLM",
        img: "",
      },
    ],
    image: "/portadas/chatbot.png",
    images: [
      "/portadas/chatbot/chatbot.png",
      "/portadas/chatbot/chatbot.mp4",
      "/portadas/chatbot/empty.png",
      "/portadas/chatbot/ask.png",
    ],
  },
  {
    title: "Traductor",
    type: "Proyecto",
    content:
      "✨ AI Translator — Aplicación desarrollada con Next.js, TypeScript y Zustand que permite traducir texto en tiempo real, detectar automáticamente el idioma, convertir voz a texto y reproducir la traducción con síntesis de voz utilizando APIs nativas del navegador (Translator, LanguageDetector, SpeechRecognition y SpeechSynthesis).",
    repository: "https://github.com/FedeCodeLab/traductor",
    deploy: "https://traductor-two.vercel.app/",
    techs: [
      {
        name: "Next.js",
        img: "/logos/next.svg",
      },
      {
        name: "Typescript",
        img: "/logos/typescript.png",
      },
      {
        name: "Tailwind",
        img: "/logos/tailwind.svg",
      },
      {
        name: "Zustand",
        img: "/logos/zustand.svg",
      },
      {
        name: "Vercel",
        img: "/logos/vercel2.png",
      },
      {
        name: "API rest",
        img: "",
      },
    ],
    image: "/portadas/traductor.png",
    images: [
      "/portadas/traductor/chino.png",
      "/portadas/traductor/traductor.mp4",
      "/portadas/traductor/ingles.png",
      "/portadas/traductor/light.png",
      "/portadas/traductor/traductor.png",
    ],
  },
  {
    title: "Github Users Finder",
    type: "Proyecto",
    content:
      "✨ GitHub Users Finder — Aplicación desarrollada con Next.js, Zustand y Tailwind CSS que permite buscar usuarios de GitHub, visualizar su información detallada y explorar sus repositorios públicos en tiempo real mediante la API de GitHub.",
    repository: "https://github.com/FedeCodeLab/github-users-finder",
    deploy: "https://github-users-finder-sepia.vercel.app/",
    techs: [
      {
        name: "Next.js",
        img: "/logos/next.svg",
      },
      {
        name: "Typescript",
        img: "/logos/typescript.png",
      },
      {
        name: "Tailwind",
        img: "/logos/tailwind.svg",
      },
      {
        name: "Zustand",
        img: "/logos/zustand.svg",
      },
      {
        name: "Vercel",
        img: "/logos/vercel2.png",
      },
      {
        name: "API rest",
        img: "",
      },
    ],
    image: "/portadas/github.png",
    images: [
      "/portadas/github/portada.png",
      "/portadas/github/search.png",
      "/portadas/github/profile.png",
      "/portadas/github/profile2.png",
      "/portadas/github/projects.png",
    ],
  },
  {
    title: "Spotify Clone",
    type: "Proyecto",
    content:
      "✨ Desarrollé un clon de Spotify con Astro.js, recreando la experiencia de un reproductor de música moderno y funcional.<br/><br/>🧪 Implementé la reproducción de canciones, control de volumen e interacción entre distintos álbumes, logrando una interfaz responsiva y fluida que emula la experiencia original de la plataforma.",
    repository: "https://github.com/FedeCodeLab/spotify-clone",
    deploy: "https://spotify-clone-fedecodelab.vercel.app/",
    techs: [
      {
        name: "Astro",
        img: "/logos/astro.png",
      },
      {
        name: "Typescript",
        img: "/logos/typescript.png",
      },
      {
        name: "Javascript",
        img: "/logos/javascript.png",
      },
      {
        name: "Svelte",
        img: "/logos/svelte.png",
      },
      {
        name: "React",
        img: "/logos/react.svg",
      },
      {
        name: "Tailwind",
        img: "/logos/tailwind.svg",
      },
      {
        name: "Vercel",
        img: "/logos/vercel2.png",
      },
    ],
    image: "/portadas/spotify.png",
  },
  {
    title: "Expansiva",
    type: "Experiencia laboral",
    content:
      "✨ Desarrollé el sitio web de Expansiva, una plataforma para un evento artístico que fusiona poesía, tecnología y estética visual. El sitio muestra el programa, artistas invitados, imagen generativa y contenido multimedia de una forma inmersiva y moderna.<br/><br/>🧪 Implementé una experiencia interactiva que combina diseño visual con contenido poético, integré galerías de imágenes, programación de actividades y secciones de contenido artístico, prioricé una interfaz responsiva y estilizada para dispositivos móviles y de escritorio y colaboré con el equipo creativo para reflejar el espíritu experimental del proyecto.",
    repository: "https://github.com/FedeCodeLab/expansiva",
    deploy: "https://expansiva.vercel.app/",
    techs: [
      {
        name: "Javascript",
        img: "/logos/javascript.png",
      },
      {
        name: "CSS",
        img: "/logos/css.svg",
      },
      {
        name: "HTML",
        img: "/logos/html.svg",
      },
      {
        name: "Vercel",
        img: "/logos/vercel2.png",
      },
    ],
    image: "/portadas/expansiva.png",
    images: [
      "/portadas/expansiva/hero.png",
      "/portadas/expansiva/video.mp4",
      "/portadas/expansiva/expansiva.png",
      "/portadas/expansiva/dates.png",
      "/portadas/expansiva/footer.png",
    ],
  },
  {
    title: "Academia de Alemán",
    type: "Proyecto",
    content:
      "Landing Page diseñada y desarrollada como proyecto final para el curso Maquetación de sitios web dinámicos con Javascript y jQuery desde cero.",
    repository: "",
    deploy: "https://curso-aleman.surge.sh/",
    techs: [
      {
        name: "Javascript",
        img: "/logos/javascript.png",
      },
      {
        name: "Jquery",
        img: "/logos/jquery.png",
      },
      {
        name: "HTML",
        img: "/logos/html.svg",
      },
      {
        name: "CSS",
        img: "/logos/css.svg",
      },
      {
        name: "Surge",
        img: "/logos/surge.png",
      },
    ],
    image: "/portadas/academia.png",
  },
];
