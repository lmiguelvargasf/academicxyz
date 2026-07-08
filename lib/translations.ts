import type { Locale } from "./i18n";

export type ResearchProject = {
  title: string;
  description: string;
  featured?: boolean;
};

export type Publication = {
  title: string;
  authors: string;
  venue: string;
  year: string;
  featured?: boolean;
};

export type Course = {
  title: string;
  institution: string;
  description: string;
};

export type JourneyEntry = {
  year: string;
  title: string;
  institution: string;
  description: string;
  example?: boolean;
};

export type TalkEntry = {
  title: string;
  venue: string;
  year: string;
  type: string;
  example?: boolean;
};

export type QuoteEntry = {
  text: string;
  attribution: string;
  role: string;
  example?: boolean;
};

export type FaqEntry = {
  question: string;
  answer: string;
  example?: boolean;
};

export type SiteCopy = {
  meta: {
    title: string;
    description: string;
  };
  skipToContent: string;
  nav: {
    about: string;
    journey: string;
    research: string;
    publications: string;
    teaching: string;
    talks: string;
    contact: string;
    menu: string;
    close: string;
  };
  language: {
    en: string;
    es: string;
    label: string;
  };
  hero: {
    name: string;
    credentials: string;
    field: string;
    university: string;
    tagline: string;
    cta: string;
    ctaSecondary: string;
    imageAlt: string;
    photoCredit: string;
  };
  about: {
    heading: string;
    paragraphs: string[];
  };
  journey: {
    heading: string;
    intro: string;
    exampleNote: string;
  };
  research: {
    heading: string;
    intro: string;
    featuredLabel: string;
    moreLabel: string;
    projects: ResearchProject[];
  };
  publications: {
    heading: string;
    intro: string;
    featuredLabel: string;
    moreLabel: string;
    viewAll: string;
    items: Publication[];
  };
  teaching: {
    heading: string;
    intro: string;
    viewCourses: string;
    items: Course[];
  };
  talks: {
    heading: string;
    intro: string;
    exampleNote: string;
    items: TalkEntry[];
  };
  quotes: {
    heading: string;
    intro: string;
    exampleNote: string;
    items: QuoteEntry[];
  };
  studentFaq: {
    heading: string;
    intro: string;
    exampleNote: string;
    items: FaqEntry[];
  };
  contact: {
    heading: string;
    intro: string;
    emailLabel: string;
    linksLabel: string;
    linkedin: string;
    cv: string;
    website: string;
    cs50: string;
  };
  footer: {
    text: string;
  };
};

const journeyEn: JourneyEntry[] = [
  {
    year: "2024",
    title: "Gordon McKay Professor of the Practice",
    institution: "Harvard School of Engineering and Applied Sciences",
    description:
      "Continuing to lead CS50 and research at the intersection of pedagogy, scalable infrastructure, and AI-assisted learning.",
  },
  {
    year: "2007",
    title: "Joined Harvard Computer Science",
    institution: "Harvard University",
    description:
      "Began teaching CS50 and building the course into one of the world's largest open learning experiences.",
  },
  {
    year: "2007",
    title: "PhD in Computer Science",
    institution: "Harvard University",
    description:
      "Dissertation on collaborative worm detection and security in sensor networks, advised by Matt Welsh and Michael D. Smith.",
  },
  {
    year: "1999",
    title: "Graduate studies in forensics & security",
    institution: "Harvard Extension School",
    description:
      "Early graduate coursework in digital forensics and cybersecurity that shaped a lasting research interest in securing systems.",
  },
  {
    year: "1995",
    title: "Example: Undergraduate award in teaching",
    institution: "Example University",
    description:
      "Replace with a real milestone — an early teaching award, fellowship, or formative research experience.",
    example: true,
  },
];

const journeyEs: JourneyEntry[] = [
  {
    year: "2024",
    title: "Profesor Gordon McKay de la Práctica",
    institution: "Escuela de Ingeniería y Ciencias Aplicadas de Harvard",
    description:
      "Continúa liderando CS50 e investigando en la intersección de pedagogía, infraestructura escalable y aprendizaje asistido por IA.",
  },
  {
    year: "2007",
    title: "Se incorpora a Ciencias de la Computación en Harvard",
    institution: "Universidad de Harvard",
    description:
      "Comienza a enseñar CS50 y a convertir el curso en una de las experiencias de aprendizaje abierto más grandes del mundo.",
  },
  {
    year: "2007",
    title: "Doctorado en Ciencias de la Computación",
    institution: "Universidad de Harvard",
    description:
      "Tesis sobre detección colaborativa de gusanos y seguridad en redes de sensores, dirigida por Matt Welsh y Michael D. Smith.",
  },
  {
    year: "1999",
    title: "Estudios de posgrado en forense y seguridad",
    institution: "Harvard Extension School",
    description:
      "Primeros cursos de posgrado en forense digital y ciberseguridad que marcaron un interés duradero en asegurar sistemas.",
  },
  {
    year: "1995",
    title: "Ejemplo: Premio de pregrado en docencia",
    institution: "Universidad de ejemplo",
    description:
      "Sustituya por un hito real — un premio docente temprano, una beca o una experiencia formativa de investigación.",
    example: true,
  },
];

const talksEn: TalkEntry[] = [
  {
    title: "Teaching CS50 with AI",
    venue: "SIGCSE 2024",
    year: "2024",
    type: "Conference keynote",
  },
  {
    title: "Computer Science for All",
    venue: "Harvard Innovation Lab",
    year: "2023",
    type: "Invited lecture",
  },
  {
    title: "Example: The Future of Open Courses",
    venue: "Example Podcast",
    year: "2022",
    type: "Podcast interview",
    example: true,
  },
  {
    title: "Example: Securing the Modern Classroom",
    venue: "Example Tech Press",
    year: "2021",
    type: "Press mention",
    example: true,
  },
];

const talksEs: TalkEntry[] = [
  {
    title: "Teaching CS50 with AI",
    venue: "SIGCSE 2024",
    year: "2024",
    type: "Conferencia magistral",
  },
  {
    title: "Informática para todos",
    venue: "Harvard Innovation Lab",
    year: "2023",
    type: "Conferencia invitada",
  },
  {
    title: "Ejemplo: El futuro de los cursos abiertos",
    venue: "Podcast de ejemplo",
    year: "2022",
    type: "Entrevista en podcast",
    example: true,
  },
  {
    title: "Ejemplo: Asegurar el aula moderna",
    venue: "Prensa tecnológica de ejemplo",
    year: "2021",
    type: "Mención en prensa",
    example: true,
  },
];

const quotesEn: QuoteEntry[] = [
  {
    text: "CS50 didn't just teach me to code — it taught me how to think about problems systematically. The course changed how I approach every technical challenge.",
    attribution: "Example Student Name",
    role: "CS50 alum, now software engineer",
    example: true,
  },
  {
    text: "David brings the rigor of a research lab and the energy of a live performance to every lecture. Collaborating on pedagogy research with his team pushed our work further than we expected.",
    attribution: "Example Collaborator",
    role: "SIGCSE co-author & CS education researcher",
    example: true,
  },
];

const quotesEs: QuoteEntry[] = [
  {
    text: "CS50 no solo me enseñó a programar — me enseñó a pensar los problemas de forma sistemática. El curso cambió cómo abordo cada reto técnico.",
    attribution: "Nombre de estudiante de ejemplo",
    role: "Alumno de CS50, ahora ingeniero de software",
    example: true,
  },
  {
    text: "David aporta el rigor de un laboratorio de investigación y la energía de una actuación en vivo a cada clase. Colaborar en investigación pedagógica con su equipo llevó nuestro trabajo más lejos de lo esperado.",
    attribution: "Colaborador de ejemplo",
    role: "Coautor SIGCSE e investigador en educación informática",
    example: true,
  },
];

const faqEn: FaqEntry[] = [
  {
    question: "Can I take CS50 without prior programming experience?",
    answer:
      "Yes. CS50 is designed for students with or without prior experience. The course starts from fundamentals and scales to more advanced topics. Many successful students begin with no background in computer science.",
  },
  {
    question: "How do I get involved in CS education research?",
    answer:
      "If you are a Harvard student interested in thesis work or research opportunities, email me with your background, what interests you about CS pedagogy or scalable learning, and any relevant coursework or projects. I read every message, though I may not be able to reply to all.",
  },
  {
    question: "Do you supervise independent study or theses?",
    answer:
      "I occasionally supervise students whose interests align with computer science education, learning platforms, or security-aware instructional design. Reach out early in the semester with a concrete proposal.",
  },
  {
    question: "Example: Can I visit a CS50 lecture?",
    answer:
      "Replace with your real policy — for example, whether lectures are open to visitors, how to request a guest seat, or links to recorded sessions.",
    example: true,
  },
];

const faqEs: FaqEntry[] = [
  {
    question: "¿Puedo tomar CS50 sin experiencia previa en programación?",
    answer:
      "Sí. CS50 está diseñado para estudiantes con o sin experiencia previa. El curso parte de fundamentos y escala hacia temas más avanzados. Muchos estudiantes con éxito comienzan sin formación previa en informática.",
  },
  {
    question: "¿Cómo puedo participar en investigación en educación informática?",
    answer:
      "Si es estudiante de Harvard interesado en trabajo de tesis u oportunidades de investigación, escríbame con su trayectoria, qué le interesa de la pedagogía informática o el aprendizaje a gran escala, y cursos o proyectos relevantes. Leo todos los mensajes, aunque no siempre puedo responder a todos.",
  },
  {
    question: "¿Supervisa estudios independientes o tesis?",
    answer:
      "Ocasionalmente superviso estudiantes cuyos intereses encajan con educación en informática, plataformas de aprendizaje o diseño instruccional consciente de la seguridad. Contacte al inicio del semestre con una propuesta concreta.",
  },
  {
    question: "Ejemplo: ¿Puedo asistir a una clase de CS50?",
    answer:
      "Sustituya por su política real — por ejemplo, si las clases están abiertas a visitantes, cómo solicitar un asiento o enlaces a sesiones grabadas.",
    example: true,
  },
];

const translations: Record<Locale, SiteCopy> = {
  en: {
    meta: {
      title: "David Malan, PhD — Harvard Computer Science",
      description:
        "Academic portfolio of David J. Malan, Gordon McKay Professor of the Practice of Computer Science at Harvard University. Research in computer science education, cybersecurity, and CS50.",
    },
    skipToContent: "Skip to main content",
    nav: {
      about: "About",
      journey: "Journey",
      research: "Research",
      publications: "Publications",
      teaching: "Teaching",
      talks: "Talks",
      contact: "Contact",
      menu: "Menu",
      close: "Close",
    },
    language: {
      en: "English",
      es: "Español",
      label: "Language",
    },
    hero: {
      name: "David Malan",
      credentials: "PhD",
      field: "Computer Science Education",
      university: "Harvard University",
      tagline:
        "I study how millions of people learn computer science — and build the courses, tools, and research that make rigorous CS accessible to everyone.",
      cta: "Explore CS50",
      ctaSecondary: "Download CV",
      imageAlt:
        "David Malan gesturing while teaching in a Harvard lecture hall",
      photoCredit: "Photo: Harvard University",
    },
    about: {
      heading: "About my work",
      paragraphs: [
        "My research interests span two realms primarily: security and education, with my most recent work focused on the latter, albeit informed by the former. Within security I have long been interested in cybersecurity specifically—threats to networks and hosts as well as defenses thereof—including work on botnet detection, digital forensics, and collaborative malware detection during my doctoral studies.",
        "Today I am best known for CS50, Harvard's introduction to computer science and one of the world's largest open courses, with millions of learners on campus and online. I design courses, tools, and learning environments that make rigorous computer science accessible to students with widely varying backgrounds—from first-time programmers to future lawyers and business leaders.",
        "Recent projects integrate generative AI into instruction and assessment, standardize cloud-based programming environments for students, and explore how large-scale online learning communities can support persistence, academic honesty, and meaningful feedback.",
      ],
    },
    journey: {
      heading: "Academic journey",
      intro:
        "From doctoral work in security to teaching and researching computer science education at global scale.",
      exampleNote: "Example entry — replace with your own milestone",
    },
    research: {
      heading: "Research & current projects",
      intro:
        "My work connects classroom practice with publishable research—especially at the intersection of pedagogy, scalable infrastructure, and security-aware design.",
      featuredLabel: "Current focus",
      moreLabel: "Additional areas",
      projects: [
        {
          title: "CS50 & computer science education",
          description:
            "Designing and studying introductory computer science at scale: pedagogy, assessment, academic honesty, ungrading, theatricality in instruction, and learner persistence in MOOCs. CS50 reaches Harvard College students and millions of learners worldwide via edX, OpenCourseWare, and YouTube.",
          featured: true,
        },
        {
          title: "AI in teaching and learning",
          description:
            "Integrating generative AI into CS50 as a personalized tutor and teaching tool—improving feedback loops, rubber-duck debugging, and student evaluation while studying how human oversight shapes effective AI-assisted learning.",
          featured: true,
        },
        {
          title: "Cybersecurity & digital forensics",
          description:
            "Earlier and ongoing interests in securing systems and understanding adversaries: collaborative worm detection, public-key infrastructure for sensor networks, disk imaging formats, and practical cybersecurity education for technical and non-technical audiences.",
        },
        {
          title: "Scalable learning platforms",
          description:
            "Building infrastructure that lets courses run reliably at scale—containerized development environments, GitHub-based autograding, cloud IDEs, and standardized programming setups that students can use from day one, on campus or online.",
        },
      ],
    },
    publications: {
      heading: "Selected publications",
      intro:
        "Recent refereed work at the forefront of CS education and AI-assisted learning. See my CV for the complete list.",
      featuredLabel: "Highlighted",
      moreLabel: "Earlier work",
      viewAll: "Full publication list (CV)",
      items: [
        {
          title: "Improving AI in CS50: Leveraging Human Feedback for Better Learning",
          authors:
            "Rongxin Liu, Julianna Zhao, Benjamin Xu, Christopher Perez, Yuliia Zhukovets, David J. Malan",
          venue: "SIGCSE 2025",
          year: "2025",
          featured: true,
        },
        {
          title: "Containerizing CS50: Standardizing Students' Programming Environments",
          authors: "David J. Malan",
          venue: "ITiCSE 2024",
          year: "2024",
          featured: true,
        },
        {
          title:
            "Teaching CS50 with AI: Leveraging Generative Artificial Intelligence in Computer Science Education",
          authors:
            "Rongxin Liu, Carter Zenke, Charlie Liu, Andrew Holmes, Patrick Thornton, David J. Malan",
          venue: "SIGCSE 2024",
          year: "2024",
          featured: true,
        },
        {
          title: "Toward an Ungraded CS50",
          authors: "David J. Malan",
          venue: "SIGCSE 2021",
          year: "2021",
        },
        {
          title: "Going Over the Cliff: MOOC Dropout Behavior at Chapter Transition",
          authors:
            "Chen Chen, Gerhard Sonnert, Philip M. Sadler, Dimitar D. Sasselov, Colin Fredericks, David J. Malan",
          venue: "Distance Education",
          year: "2020",
        },
        {
          title:
            "Implementing Public-Key Infrastructure for Sensor Networks",
          authors: "David J. Malan, Matt Welsh, Michael D. Smith",
          venue: "ACM Transactions on Sensor Networks",
          year: "2008",
        },
      ],
    },
    teaching: {
      heading: "Teaching",
      intro:
        "I teach and adapt computer science for concentrators, professionals, and lifelong learners across Harvard and online.",
      viewCourses: "Course catalog on Harvard site",
      items: [
        {
          title: "CS50: Introduction to Computer Science",
          institution: "Harvard College",
          description:
            "Harvard's flagship introduction to the intellectual enterprises of computer science and the art of programming—for concentrators and non-concentrators alike, with or without prior experience.",
        },
        {
          title: "CS E-159: Introduction to Cybersecurity",
          institution: "Harvard Extension & Summer School",
          description:
            "An introduction to cybersecurity for technical and non-technical audiences: securing accounts, data, systems, and software while understanding risk, usability, and real-world threats.",
        },
        {
          title: "CS50 for MBAs & CS50 for JDs",
          institution: "Harvard Business School & Harvard Law School",
          description:
            "Variants of CS50 tailored for future managers and attorneys who need to understand technology's design decisions, legal implications, and vocabulary without becoming full-time developers.",
        },
        {
          title: "HarvardX online courses",
          institution: "HarvardX / edX",
          description:
            "Open courses including CS50x, CS50P (Python), CS50 SQL, CS50R, and CS50 Scratch—free to learners worldwide with hands-on problem sets and projects.",
        },
      ],
    },
    talks: {
      heading: "Talks & media",
      intro:
        "Selected invited lectures, conference presentations, and media appearances.",
      exampleNote: "Example entry — replace with a real talk or mention",
      items: talksEn,
    },
    quotes: {
      heading: "From students & collaborators",
      intro:
        "What learners and research partners say about working together.",
      exampleNote: "Example quote — replace with a real testimonial",
      items: quotesEn,
    },
    studentFaq: {
      heading: "Questions from students",
      intro:
        "Common questions about courses, research opportunities, and getting involved.",
      exampleNote: "Example entry — replace with your real policy",
      items: faqEn,
    },
    contact: {
      heading: "Contact",
      intro:
        "I welcome messages from students, colleagues, journalists, and potential collaborators. Email is the best way to reach me.",
      emailLabel: "Email",
      linksLabel: "Links",
      linkedin: "LinkedIn",
      cv: "Curriculum vitae (PDF)",
      website: "Harvard faculty page",
      cs50: "CS50",
    },
    footer: {
      text: "David J. Malan · Harvard School of Engineering and Applied Sciences",
    },
  },
  es: {
    meta: {
      title: "David Malan, PhD — Ciencias de la Computación en Harvard",
      description:
        "Portafolio académico de David J. Malan, Profesor Gordon McKay de la Práctica de Ciencias de la Computación en la Universidad de Harvard. Investigación en educación en informática, ciberseguridad y CS50.",
    },
    skipToContent: "Saltar al contenido principal",
    nav: {
      about: "Sobre mí",
      journey: "Trayectoria",
      research: "Investigación",
      publications: "Publicaciones",
      teaching: "Enseñanza",
      talks: "Charlas",
      contact: "Contacto",
      menu: "Menú",
      close: "Cerrar",
    },
    language: {
      en: "English",
      es: "Español",
      label: "Idioma",
    },
    hero: {
      name: "David Malan",
      credentials: "PhD",
      field: "Educación en Ciencias de la Computación",
      university: "Universidad de Harvard",
      tagline:
        "Estudio cómo millones de personas aprenden informática — y construyo los cursos, herramientas e investigación que hacen accesible una CS rigurosa para todos.",
      cta: "Explorar CS50",
      ctaSecondary: "Descargar CV",
      imageAlt:
        "David Malan gesticulando mientras enseña en un aula de Harvard",
      photoCredit: "Foto: Universidad de Harvard",
    },
    about: {
      heading: "Sobre mi trabajo",
      paragraphs: [
        "Mis intereses de investigación abarcan principalmente dos ámbitos: la seguridad y la educación, con mi trabajo más reciente centrado en este último, aunque informado por el primero. En seguridad me ha interesado durante mucho tiempo la ciberseguridad en concreto—amenazas a redes y equipos, así como sus defensas—incluyendo detección de botnets, forense digital y detección colaborativa de malware durante mis estudios de doctorado.",
        "Hoy soy conocido sobre todo por CS50, la introducción a las ciencias de la computación de Harvard y uno de los cursos abiertos más grandes del mundo, con millones de estudiantes en el campus y en línea. Diseño cursos, herramientas y entornos de aprendizaje que hacen accesible una informática rigurosa a estudiantes con trayectorias muy distintas—desde quienes programan por primera vez hasta futuros abogados y directivos.",
        "Los proyectos recientes integran IA generativa en la enseñanza y la evaluación, estandarizan entornos de programación en la nube para estudiantes y exploran cómo las comunidades de aprendizaje en línea a gran escala pueden favorecer la persistencia, la honestidad académica y una retroalimentación significativa.",
      ],
    },
    journey: {
      heading: "Trayectoria académica",
      intro:
        "Desde el doctorado en seguridad hasta enseñar e investigar educación en informática a escala global.",
      exampleNote: "Entrada de ejemplo — sustituya por su propio hito",
    },
    research: {
      heading: "Investigación y proyectos actuales",
      intro:
        "Mi trabajo conecta la práctica en el aula con investigación publicable—especialmente en la intersección de la pedagogía, la infraestructura escalable y el diseño consciente de la seguridad.",
      featuredLabel: "Enfoque actual",
      moreLabel: "Áreas adicionales",
      projects: [
        {
          title: "CS50 y educación en informática",
          description:
            "Diseño y estudio de la introducción a la informática a gran escala: pedagogía, evaluación, honestidad académica, evaluación sin notas, teatralidad en la enseñanza y persistencia de estudiantes en MOOC. CS50 llega a estudiantes de Harvard College y a millones de personas en todo el mundo mediante edX, OpenCourseWare y YouTube.",
          featured: true,
        },
        {
          title: "IA en la enseñanza y el aprendizaje",
          description:
            "Integración de IA generativa en CS50 como tutor personalizado y herramienta docente—mejorando bucles de retroalimentación, depuración «rubber duck» y evaluación estudiantil, y estudiando cómo la supervisión humana moldea un aprendizaje asistido por IA eficaz.",
          featured: true,
        },
        {
          title: "Ciberseguridad y forense digital",
          description:
            "Intereses anteriores y actuales en asegurar sistemas y comprender adversarios: detección colaborativa de gusanos, infraestructura de clave pública para redes de sensores, formatos de imagen de disco y educación práctica en ciberseguridad para públicos técnicos y no técnicos.",
        },
        {
          title: "Plataformas de aprendizaje escalables",
          description:
            "Construcción de infraestructura que permite impartir cursos de forma fiable a gran escala—entornos de desarrollo en contenedores, calificación automática con GitHub, IDE en la nube y configuraciones de programación estandarizadas desde el primer día, en campus o en línea.",
        },
      ],
    },
    publications: {
      heading: "Publicaciones seleccionadas",
      intro:
        "Trabajos arbitrados recientes en la vanguardia de la educación informática y el aprendizaje asistido por IA. Consulte mi CV para la lista completa.",
      featuredLabel: "Destacadas",
      moreLabel: "Trabajos anteriores",
      viewAll: "Lista completa de publicaciones (CV)",
      items: [
        {
          title:
            "Improving AI in CS50: Leveraging Human Feedback for Better Learning",
          authors:
            "Rongxin Liu, Julianna Zhao, Benjamin Xu, Christopher Perez, Yuliia Zhukovets, David J. Malan",
          venue: "SIGCSE 2025",
          year: "2025",
          featured: true,
        },
        {
          title:
            "Containerizing CS50: Standardizing Students' Programming Environments",
          authors: "David J. Malan",
          venue: "ITiCSE 2024",
          year: "2024",
          featured: true,
        },
        {
          title:
            "Teaching CS50 with AI: Leveraging Generative Artificial Intelligence in Computer Science Education",
          authors:
            "Rongxin Liu, Carter Zenke, Charlie Liu, Andrew Holmes, Patrick Thornton, David J. Malan",
          venue: "SIGCSE 2024",
          year: "2024",
          featured: true,
        },
        {
          title: "Toward an Ungraded CS50",
          authors: "David J. Malan",
          venue: "SIGCSE 2021",
          year: "2021",
        },
        {
          title:
            "Going Over the Cliff: MOOC Dropout Behavior at Chapter Transition",
          authors:
            "Chen Chen, Gerhard Sonnert, Philip M. Sadler, Dimitar D. Sasselov, Colin Fredericks, David J. Malan",
          venue: "Distance Education",
          year: "2020",
        },
        {
          title:
            "Implementing Public-Key Infrastructure for Sensor Networks",
          authors: "David J. Malan, Matt Welsh, Michael D. Smith",
          venue: "ACM Transactions on Sensor Networks",
          year: "2008",
        },
      ],
    },
    teaching: {
      heading: "Enseñanza",
      intro:
        "Enseño y adapto la informática para concentradores, profesionales y aprendices de por vida en Harvard y en línea.",
      viewCourses: "Catálogo de cursos en el sitio de Harvard",
      items: [
        {
          title: "CS50: Introducción a las Ciencias de la Computación",
          institution: "Harvard College",
          description:
            "La introducción emblemática de Harvard a las empresas intelectuales de la informática y al arte de programar—para concentradores y no concentradores, con o sin experiencia previa.",
        },
        {
          title: "CS E-159: Introducción a la Ciberseguridad",
          institution: "Harvard Extension y Summer School",
          description:
            "Introducción a la ciberseguridad para públicos técnicos y no técnicos: asegurar cuentas, datos, sistemas y software comprendiendo riesgo, usabilidad y amenazas reales.",
        },
        {
          title: "CS50 para MBAs y CS50 para JDs",
          institution: "Harvard Business School y Harvard Law School",
          description:
            "Variantes de CS50 para futuros directivos y abogados que necesitan entender las decisiones de diseño tecnológico, sus implicaciones legales y su vocabulario sin convertirse en desarrolladores a tiempo completo.",
        },
        {
          title: "Cursos en línea de HarvardX",
          institution: "HarvardX / edX",
          description:
            "Cursos abiertos como CS50x, CS50P (Python), CS50 SQL, CS50R y CS50 Scratch—gratuitos para estudiantes de todo el mundo, con conjuntos de problemas y proyectos prácticos.",
        },
      ],
    },
    talks: {
      heading: "Charlas y medios",
      intro:
        "Conferencias invitadas, presentaciones en congresos y apariciones en medios seleccionadas.",
      exampleNote: "Entrada de ejemplo — sustituya por una charla o mención real",
      items: talksEs,
    },
    quotes: {
      heading: "De estudiantes y colaboradores",
      intro:
        "Lo que estudiantes y socios de investigación dicen sobre trabajar juntos.",
      exampleNote: "Cita de ejemplo — sustituya por un testimonio real",
      items: quotesEs,
    },
    studentFaq: {
      heading: "Preguntas de estudiantes",
      intro:
        "Preguntas frecuentes sobre cursos, oportunidades de investigación y cómo participar.",
      exampleNote: "Entrada de ejemplo — sustituya por su política real",
      items: faqEs,
    },
    contact: {
      heading: "Contacto",
      intro:
        "Recibo con agrado mensajes de estudiantes, colegas, periodistas y posibles colaboradores. El correo electrónico es la mejor forma de contactarme.",
      emailLabel: "Correo electrónico",
      linksLabel: "Enlaces",
      linkedin: "LinkedIn",
      cv: "Currículum vitae (PDF)",
      website: "Página docente de Harvard",
      cs50: "CS50",
    },
    footer: {
      text: "David J. Malan · Escuela de Ingeniería y Ciencias Aplicadas de Harvard",
    },
  },
};

export function getJourneyEntries(locale: Locale): JourneyEntry[] {
  return locale === "es" ? journeyEs : journeyEn;
}

export function getTranslations(locale: Locale): SiteCopy {
  return translations[locale];
}

export const externalLinks = {
  email: "mailto:malan@harvard.edu",
  linkedin: "https://www.linkedin.com/in/malan/",
  cv: "https://cs.harvard.edu/malan/cv/malan.pdf",
  website: "https://cs.harvard.edu/malan/",
  cs50: "https://cs50.harvard.edu/",
} as const;
