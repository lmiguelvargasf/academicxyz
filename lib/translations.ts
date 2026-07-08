import type { Locale } from "./i18n";

export type ResearchProject = {
  title: string;
  description: string;
};

export type Publication = {
  title: string;
  authors: string;
  venue: string;
  year: string;
};

export type Course = {
  title: string;
  institution: string;
  description: string;
};

export type SiteCopy = {
  meta: {
    title: string;
    description: string;
  };
  skipToContent: string;
  nav: {
    about: string;
    research: string;
    publications: string;
    teaching: string;
    contact: string;
  };
  language: {
    en: string;
    es: string;
    label: string;
  };
  hero: {
    name: string;
    credentials: string;
    role: string;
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
  research: {
    heading: string;
    intro: string;
    projects: ResearchProject[];
  };
  publications: {
    heading: string;
    intro: string;
    viewAll: string;
    items: Publication[];
  };
  teaching: {
    heading: string;
    intro: string;
    viewCourses: string;
    items: Course[];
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
      research: "Research",
      publications: "Publications",
      teaching: "Teaching",
      contact: "Contact",
    },
    language: {
      en: "English",
      es: "Español",
      label: "Language",
    },
    hero: {
      name: "David Malan",
      credentials: "PhD",
      role: "Gordon McKay Professor of the Practice of Computer Science",
      university: "Harvard University",
      tagline:
        "I teach and study how people learn computer science—through CS50 and beyond—while drawing on a background in cybersecurity and digital forensics.",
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
        "Today I am best known for CS50, Harvard’s introduction to computer science and one of the world’s largest open courses, with millions of learners on campus and online. I design courses, tools, and learning environments that make rigorous computer science accessible to students with widely varying backgrounds—from first-time programmers to future lawyers and business leaders.",
        "Recent projects integrate generative AI into instruction and assessment, standardize cloud-based programming environments for students, and explore how large-scale online learning communities can support persistence, academic honesty, and meaningful feedback.",
      ],
    },
    research: {
      heading: "Research & current projects",
      intro:
        "My work connects classroom practice with publishable research—especially at the intersection of pedagogy, scalable infrastructure, and security-aware design.",
      projects: [
        {
          title: "CS50 & computer science education",
          description:
            "Designing and studying introductory computer science at scale: pedagogy, assessment, academic honesty, ungrading, theatricality in instruction, and learner persistence in MOOCs. CS50 reaches Harvard College students and millions of learners worldwide via edX, OpenCourseWare, and YouTube.",
        },
        {
          title: "AI in teaching and learning",
          description:
            "Integrating generative AI into CS50 as a personalized tutor and teaching tool—improving feedback loops, rubber-duck debugging, and student evaluation while studying how human oversight shapes effective AI-assisted learning.",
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
        "A sample of recent refereed work. See my CV for the full list of publications, talks, and tutorials.",
      viewAll: "Full publication list (CV)",
      items: [
        {
          title: "Improving AI in CS50: Leveraging Human Feedback for Better Learning",
          authors:
            "Rongxin Liu, Julianna Zhao, Benjamin Xu, Christopher Perez, Yuliia Zhukovets, David J. Malan",
          venue: "SIGCSE 2025",
          year: "2025",
        },
        {
          title: "Containerizing CS50: Standardizing Students’ Programming Environments",
          authors: "David J. Malan",
          venue: "ITiCSE 2024",
          year: "2024",
        },
        {
          title:
            "Teaching CS50 with AI: Leveraging Generative Artificial Intelligence in Computer Science Education",
          authors:
            "Rongxin Liu, Carter Zenke, Charlie Liu, Andrew Holmes, Patrick Thornton, David J. Malan",
          venue: "SIGCSE 2024",
          year: "2024",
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
            "Harvard’s flagship introduction to the intellectual enterprises of computer science and the art of programming—for concentrators and non-concentrators alike, with or without prior experience.",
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
            "Variants of CS50 tailored for future managers and attorneys who need to understand technology’s design decisions, legal implications, and vocabulary without becoming full-time developers.",
        },
        {
          title: "HarvardX online courses",
          institution: "HarvardX / edX",
          description:
            "Open courses including CS50x, CS50P (Python), CS50 SQL, CS50R, and CS50 Scratch—free to learners worldwide with hands-on problem sets and projects.",
        },
      ],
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
      research: "Investigación",
      publications: "Publicaciones",
      teaching: "Enseñanza",
      contact: "Contacto",
    },
    language: {
      en: "English",
      es: "Español",
      label: "Idioma",
    },
    hero: {
      name: "David Malan",
      credentials: "PhD",
      role: "Profesor Gordon McKay de la Práctica de Ciencias de la Computación",
      university: "Universidad de Harvard",
      tagline:
        "Enseño y estudio cómo las personas aprenden ciencias de la computación—a través de CS50 y más allá—con una formación en ciberseguridad y forense digital.",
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
    research: {
      heading: "Investigación y proyectos actuales",
      intro:
        "Mi trabajo conecta la práctica en el aula con investigación publicable—especialmente en la intersección de la pedagogía, la infraestructura escalable y el diseño consciente de la seguridad.",
      projects: [
        {
          title: "CS50 y educación en informática",
          description:
            "Diseño y estudio de la introducción a la informática a gran escala: pedagogía, evaluación, honestidad académica, evaluación sin notas, teatralidad en la enseñanza y persistencia de estudiantes en MOOC. CS50 llega a estudiantes de Harvard College y a millones de personas en todo el mundo mediante edX, OpenCourseWare y YouTube.",
        },
        {
          title: "IA en la enseñanza y el aprendizaje",
          description:
            "Integración de IA generativa en CS50 como tutor personalizado y herramienta docente—mejorando bucles de retroalimentación, depuración «rubber duck» y evaluación estudiantil, y estudiando cómo la supervisión humana moldea un aprendizaje asistido por IA eficaz.",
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
        "Una muestra de trabajos arbitrados recientes. Consulte mi CV para la lista completa de publicaciones, charlas y tutoriales.",
      viewAll: "Lista completa de publicaciones (CV)",
      items: [
        {
          title:
            "Improving AI in CS50: Leveraging Human Feedback for Better Learning",
          authors:
            "Rongxin Liu, Julianna Zhao, Benjamin Xu, Christopher Perez, Yuliia Zhukovets, David J. Malan",
          venue: "SIGCSE 2025",
          year: "2025",
        },
        {
          title:
            "Containerizing CS50: Standardizing Students’ Programming Environments",
          authors: "David J. Malan",
          venue: "ITiCSE 2024",
          year: "2024",
        },
        {
          title:
            "Teaching CS50 with AI: Leveraging Generative Artificial Intelligence in Computer Science Education",
          authors:
            "Rongxin Liu, Carter Zenke, Charlie Liu, Andrew Holmes, Patrick Thornton, David J. Malan",
          venue: "SIGCSE 2024",
          year: "2024",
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
