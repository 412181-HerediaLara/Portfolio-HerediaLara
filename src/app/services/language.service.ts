import { Injectable, signal } from '@angular/core';

export type Lang = 'es' | 'en';

export interface Localized {
  es: string;
  en: string;
}

const DICT: Record<string, Localized> = {
  'nav.home': { es: 'Inicio', en: 'Home' },
  'nav.projects': { es: 'Proyectos', en: 'Projects' },
  'nav.meta': { es: 'CASO 01 / 2026', en: 'CASE 01 / 2026' },
  'nav.menuLabel': { es: 'Abrir menú', en: 'Open menu' },
  'nav.langLabel': { es: 'Cambiar idioma', en: 'Switch language' },

  'hero.role': { es: 'DESARROLLADORA DE SOFTWARE / TRAINEE · JUNIOR', en: 'SOFTWARE DEVELOPER / TRAINEE · JUNIOR' },
  'hero.title1': { es: 'Hola, soy Lara.', en: "Hi, I'm Lara." },
  'hero.title2': { es: 'Construyo cosas para', en: 'I build things for' },
  'hero.title3': { es: 'el mundo digital.', en: 'the digital world.' },
  'hero.subtitle': {
    es: 'Estudiante de Programación en UTN Córdoba (cursado finalizado, etapa de tesis). Desarrollo software con curiosidad, criterio y foco en backend e IA aplicada.',
    en: 'Programming student at UTN Córdoba (coursework completed, thesis stage). I develop software with curiosity, judgment, and a focus on backend and applied AI.'
  },
  'hero.projects': { es: 'Ver proyectos', en: 'View projects' },
  'hero.contact': { es: 'Hablemos', en: "Let's talk" },
  'hero.scroll': { es: 'DESLIZÁ PARA EXPLORAR ↓', en: 'SCROLL TO EXPLORE ↓' },
  'hero.online': { es: 'SISTEMA EN LÍNEA', en: 'SYSTEM ONLINE' },

  'about.label': { es: '01 / SOBRE MÍ', en: '01 / ABOUT' },
  'about.title': { es: 'La persona detrás del código.', en: 'The person behind the code.' },
  'about.p1a': { es: 'Soy ', en: "I'm " },
  'about.p1b': {
    es: ', estudiante de la Tecnicatura en Programación en la Universidad Tecnológica Nacional (Facultad Regional Córdoba). Ya finalicé el cursado de todas las materias (4to cuatrimestre de 3er año) y estoy en la etapa final de realización y presentación de tesis.',
    en: ', a Programming student at Universidad Tecnológica Nacional (Facultad Regional Córdoba). I have completed all coursework (4th trimester of 3rd year) and I am in the final stage of writing and presenting my thesis.'
  },
  'about.p2': {
    es: 'Trabajo en proyectos académicos combinando Java, Spring Boot, Angular e IA aplicada.',
    en: 'I work on academic projects combining Java, Spring Boot, Angular, and applied AI.'
  },
  'about.expLabel': { es: 'EXPERIENCIA', en: 'EXPERIENCE' },
  'about.expTitle': { es: 'Experiencia académica', en: 'Academic experience' },
  'about.expText': {
    es: 'Actualmente no cuento con experiencia laboral previa; mi experiencia proviene de proyectos académicos grupales e individuales con enfoque real en backend, APIs, testing e IA aplicada.',
    en: 'I do not have prior work experience yet; my experience comes from group and individual academic projects with a real focus on backend, APIs, testing, and applied AI.'
  },
  'about.processLabel': { es: 'PROCESO', en: 'PROCESS' },
  'about.processTitle': { es: 'Cómo trabajo', en: 'How I work' },
  'about.processPhrase': { es: 'explorar → diseñar → construir → testear → iterar', en: 'explore → design → build → test → iterate' },
  'about.processText': {
    es: 'Priorizo código limpio, trabajo en equipo, adaptabilidad, buena comunicación y testing.',
    en: 'I prioritize clean code, teamwork, adaptability, good communication, and testing.'
  },
  'about.focusLabel': { es: 'IDIOMAS Y ENFOQUE', en: 'LANGUAGES & FOCUS' },
  'about.focus1': { es: 'Español nativo', en: 'Native Spanish' },
  'about.focus2': { es: 'Inglés B2 (oral y escrito)', en: 'English B2 (spoken and written)' },
  'about.focus3': { es: 'Córdoba, Argentina', en: 'Córdoba, Argentina' },
  'about.availLabel': { es: 'DISPONIBILIDAD', en: 'AVAILABILITY' },
  'about.availText': {
    es: 'Buscando un rol trainee / junior para aportar combinando desarrollo de software e IA.',
    en: 'Seeking a trainee / junior role to contribute by combining software development and AI.'
  },

  'work.label': { es: '02 / TRABAJOS SELECCIONADOS', en: '02 / SELECTED WORK' },
  'work.title': { es: 'Proyectos seleccionados', en: 'Selected projects' },
  'work.viewAll': { es: 'Ver todos ↗', en: 'View all ↗' },
  'work.featured': { es: '01 / DESTACADO', en: '01 / FEATURED' },
  'work.academic': { es: '02 / ACADÉMICO', en: '02 / ACADEMIC' },
  'work.academic2': { es: '03 / ACADÉMICO', en: '03 / ACADEMIC' },
  'work.c1desc': { es: 'Plataforma educativa gamificada · Microservicio LLM/RAG', en: 'Gamified learning platform · LLM/RAG microservice' },
  'work.c2desc': { es: 'Proyecto grupal con jugabilidad online y webhooks', en: 'Group project with online gameplay and webhooks' },
  'work.c3title': { es: 'Entradas de Cine', en: 'Cinema Tickets' },
  'work.c3desc': { es: 'Aplicación web conectada a API con Entity Framework', en: 'Web application connected to an API with Entity Framework' },

  'toolkit.label': { es: '03 / HERRAMIENTAS', en: '03 / TOOLKIT' },
  'toolkit.title': { es: 'Herramientas con las que trabajo', en: 'Tools I work with' },

  'contact.label': { es: '04 / CONTACTO', en: '04 / CONTACT' },
  'contact.title1': { es: '¿Tenés una buena idea?', en: 'Have a good idea?' },
  'contact.title2': { es: 'Hagámosla realidad.', en: "Let's make it real." },
  'contact.subtitle': {
    es: 'Si querés conversar sobre oportunidades trainee / junior, proyectos o colaboraciones, podés escribirme directamente por cualquiera de estos canales.',
    en: "If you'd like to talk about trainee / junior opportunities, projects, or collaborations, you can write to me directly through any of these channels."
  },
  'contact.emailLabel': { es: 'CORREO ↗', en: 'EMAIL ↗' },
  'contact.emailTitle': { es: 'Correo directo', en: 'Direct email' },
  'contact.phoneLabel': { es: 'TELÉFONO / WHATSAPP ↗', en: 'PHONE / WHATSAPP ↗' },
  'contact.phoneTitle': { es: 'Teléfono / WhatsApp', en: 'Phone / WhatsApp' },
  'contact.linkedinLabel': { es: 'LINKEDIN ↗', en: 'LINKEDIN ↗' },
  'contact.linkedinTitle': { es: 'Perfil profesional', en: 'Professional profile' },
  'contact.githubLabel': { es: 'GITHUB ↗', en: 'GITHUB ↗' },
  'contact.githubTitle': { es: 'Código y repos', en: 'Code and repos' },

  'footer.home': {
    es: '© 2026 LARA JAZMÍN HEREDIA · HECHO CON CURIOSIDAD Y UN POCO DE CROMO',
    en: '© 2026 LARA JAZMÍN HEREDIA · MADE WITH CURIOSITY & A LITTLE CHROME'
  },
  'footer.right': {
    es: 'JAVA · IA/LLM · INGENIERÍA BACKEND',
    en: 'JAVA · AI/LLM · BACKEND ENGINEERING'
  },
  'footer.projects': {
    es: 'LARA JAZMÍN HEREDIA · PORTAFOLIO DE DESARROLLO DE SOFTWARE',
    en: 'LARA JAZMÍN HEREDIA · SOFTWARE DEVELOPMENT PORTFOLIO'
  },

  'proj.indexLabel': { es: '02 / TRABAJOS SELECCIONADOS', en: '02 / SELECTED WORK' },
  'proj.indexTitle': { es: 'Proyectos académicos', en: 'Academic projects' },
  'proj.indexIntro': {
    es: 'Seleccioná un proyecto para explorar el detalle completo, el rol que cumplí, las decisiones técnicas y los enlaces al código o demos.',
    en: 'Select a project to explore the full details, the role I played, technical decisions, and links to code or demos.'
  },
  'proj.seeDetail': { es: 'Ver detalle ↗', en: 'View details ↗' },
  'proj.back': { es: '← Volver a proyectos', en: '← Back to projects' },
  'proj.selected': { es: 'TRABAJO SELECCIONADO · ', en: 'SELECTED WORK · ' },
  'proj.selectedAi': { es: 'TRABAJO SELECCIONADO · IA APLICADA', en: 'SELECTED WORK · APPLIED AI' },
  'proj.roleLabel': { es: 'ROL', en: 'ROLE' },
  'proj.projectLabel': { es: 'PROYECTO', en: 'PROJECT' },

  'au.intro': {
    es: 'Proyecto grupal en un curso de 100 alumnos en equipos de 10 por microservicio. Fui responsable del microservicio de LLM: ingesta multiformato, recuperación de contexto (RAG) con embeddings locales (e5-base, ONNX) y experiencias de IA contextual.',
    en: 'Group project in a 100-student course, organized into teams of 10 per microservice. I was responsible for the LLM microservice: multiformat ingestion, context retrieval (RAG) with local embeddings (e5-base, ONNX), and contextual AI experiences.'
  },
  'au.roleValue': { es: 'DESARROLLADORA BACKEND · IA/LLM', en: 'BACKEND DEVELOPER · AI/LLM' },
  'au.projectValue': { es: 'UTN FRC · PROYECTO INTEGRADOR', en: 'UTN FRC · INTEGRATIVE PROJECT' },
  'au.demo': { es: '▶ Demo · 3 min', en: '▶ Demo · 3 min' },
  'au.presentation': { es: '▶ Presentación · 40 min', en: '▶ Presentation · 40 min' },
  'au.repo': { es: 'Repositorio GitHub ↗', en: 'GitHub repository ↗' },

  'au.productLabel': { es: '01 / EL PRODUCTO', en: '01 / THE PRODUCT' },
  'au.productTitle': { es: 'Aprender se convierte en una aventura.', en: 'Learning becomes an adventure.' },
  'au.productIntro': {
    es: 'AulaQuest conecta la experiencia de estudiantes, docentes e instituciones en una plataforma educativa gamificada, con IA integrada en los flujos de aprendizaje.',
    en: 'AulaQuest connects the experience of students, teachers, and institutions in a gamified learning platform, with AI integrated into learning workflows.'
  },
  'au.c1Label': { es: '01 — ESTUDIANTES', en: '01 — STUDENTS' },
  'au.c1Title': { es: 'Aprender explorando', en: 'Learn by exploring' },
  'au.c1Text': {
    es: 'Un mapa de unidades, desafíos y progreso. El cuaderno personal reúne fuentes, notas y asistencia inteligente para estudiar.',
    en: 'A map of units, challenges, and progress. The personal notebook brings together sources, notes, and intelligent assistance for studying.'
  },
  'au.chipNotebook': { es: 'Cuaderno', en: 'Notebook' },
  'au.chipAiTutor': { es: 'Tutor IA', en: 'AI tutor' },
  'au.chipGamification': { es: 'Gamificación', en: 'Gamification' },
  'au.c2Label': { es: '02 — DOCENTES', en: '02 — TEACHERS' },
  'au.c2Title': { es: 'Enseñar con contexto', en: 'Teach with context' },
  'au.c2Text': {
    es: 'Materiales organizados por unidad, herramientas de evaluación y un centro de ayuda contextual para acompañar la cursada.',
    en: 'Materials organized by unit, assessment tools, and a contextual help center to support the course.'
  },
  'au.chipCourse': { es: 'Contenido del curso', en: 'Course content' },
  'au.chipHelp': { es: 'Centro de ayuda', en: 'Help center' },
  'au.chipAssessment': { es: 'Evaluación', en: 'Assessment' },
  'au.c3Label': { es: '03 — INSTITUCIONES', en: '03 — INSTITUTIONS' },
  'au.c3Title': { es: 'Ver el panorama completo', en: 'See the bigger picture' },
  'au.c3Text': {
    es: 'Administración multiorganizacional, seguimiento, alertas y control del uso de IA en un entorno centralizado.',
    en: 'Multi-organization administration, tracking, alerts, and control of AI usage in a centralized environment.'
  },
  'au.chipMulti': { es: 'Multiorganización', en: 'Multi-organization' },
  'au.chipMonitoring': { es: 'Monitoreo', en: 'Monitoring' },
  'au.chipGovernance': { es: 'Gobernanza', en: 'Governance' },

  'au.contributionLabel': { es: '02 / MI APORTE', en: '02 / MY CONTRIBUTION' },
  'au.contributionTitle': { es: 'De materia prima a conocimiento útil.', en: 'From raw material to useful knowledge.' },
  'au.contributionIntro': {
    es: 'Mi foco estuvo en el microservicio LLM: construir capacidades reutilizables de ingesta, recuperación y asistencia contextual.',
    en: 'My focus was the LLM microservice: building reusable ingestion, retrieval, and contextual assistance capabilities.'
  },
  'au.coreLabel': { es: 'APORTE PRINCIPAL · EP-09', en: 'CORE CONTRIBUTION · EP-09' },
  'au.coreTitle': { es: 'Motor RAG multiformato', en: 'Multiformat RAG Engine' },
  'au.coreText': {
    es: 'Pipeline de ingesta para archivos, imágenes, videos, links y repositorios de GitHub. Embeddings locales (e5-base, ONNX) por relación costo-calidad, sin límite de uso y con los datos fuera de la nube.',
    en: 'Ingestion pipeline for files, images, videos, links, and GitHub repositories. Local embeddings (e5-base, ONNX) for cost-quality balance, with no usage limits and data kept outside the cloud.'
  },
  'au.chipHybrid': { es: 'Recuperación híbrida', en: 'Hybrid retrieval' },
  'au.learningLabel': { es: 'EXPERIENCIAS DE APRENDIZAJE', en: 'LEARNING EXPERIENCES' },
  'au.helpTitle': { es: 'Centro de ayuda con IA', en: 'AI Help Center' },
  'au.helpText': {
    es: 'Chatbot y centro de ayuda con plantillas, ingesta de manuales, rutas de pantalla y contratos OpenAPI para integrar el servicio.',
    en: 'Chatbot and help center with templates, manual ingestion, screen routes, and OpenAPI contracts to integrate the service.'
  },
  'au.studentLabel': { es: 'EXPERIENCIA DEL ESTUDIANTE', en: 'STUDENT EXPERIENCE' },
  'au.notebookTitle': { es: '“Mi cuaderno” (estilo NotebookLM)', en: '“My notebook” (NotebookLM-style)' },
  'au.notebookText': {
    es: 'Fuentes del curso y propias, historial, varias conversaciones, tono configurable, notas y resúmenes.',
    en: 'Course and personal sources, history, multiple conversations, configurable tone, notes, and summaries.'
  },

  'au.pipelineLabel': { es: '03 / CÓMO FUNCIONA POR DENTRO', en: '03 / UNDER THE HOOD' },
  'au.pipelineTitle': { es: 'El pipeline de conocimiento.', en: 'The knowledge pipeline.' },
  'au.p1Label': { es: '01 / ENTRADA', en: '01 / INPUT' },
  'au.p1Title': { es: 'Fuentes de conocimiento', en: 'Knowledge sources' },
  'au.p1Text': { es: 'PDF · HTML · MD · GitHub · Multimedia', en: 'PDF · HTML · MD · GitHub · Media' },
  'au.p2Label': { es: '02 / PROCESO', en: '02 / PROCESS' },
  'au.p2Title': { es: 'Extracción', en: 'Extraction' },
  'au.p2Text': { es: 'Análisis · OCR · Fragmentación', en: 'Parsing · OCR · Chunking' },
  'au.p3Label': { es: '03 / ÍNDICE', en: '03 / INDEX' },
  'au.p3Title': { es: 'Embeddings e índice', en: 'Embeddings & index' },
  'au.p3Text': { es: 'e5-base · ONNX · pgvector · FTS', en: 'e5-base · ONNX · pgvector · FTS' },
  'au.p4Label': { es: '04 / RECUPERACIÓN', en: '04 / RETRIEVE' },
  'au.p4Title': { es: 'Recuperación híbrida', en: 'Hybrid retrieval' },
  'au.p4Text': { es: 'Búsqueda · MMR · Citas', en: 'Search · MMR · Citations' },
  'au.p5Label': { es: '05 / ENTREGA', en: '05 / DELIVER' },
  'au.p5Title': { es: 'Experiencias de IA', en: 'AI experiences' },
  'au.p5Text': { es: 'Gateway · RAG · Tutor · Ayuda', en: 'Gateway · RAG · Tutor · Help' },

  'au.archLabel': { es: 'ARQUITECTURA', en: 'ARCHITECTURE' },
  'au.archTitle': { es: 'Diseño hexagonal', en: 'Hexagonal design' },
  'au.archText': {
    es: 'Dominio desacoplado de Spring, casos de uso y adaptadores para persistencia, proveedores de IA y APIs.',
    en: 'Domain decoupled from Spring, use cases, and adapters for persistence, AI providers, and APIs.'
  },
  'au.relLabel': { es: 'CONFIABILIDAD', en: 'RELIABILITY' },
  'au.relTitle': { es: 'Flujos asíncronos confiables', en: 'Durable async workflows' },
  'au.relText': {
    es: 'Outbox transaccional en PostgreSQL, workers con bloqueo de filas y publicación a Kafka.',
    en: 'Transactional outbox in PostgreSQL, row-locking workers, and publishing to Kafka.'
  },
  'au.gatewayLabel': { es: 'GATEWAY DE IA', en: 'AI GATEWAY' },
  'au.gatewayTitle': { es: 'Acceso controlado a modelos', en: 'Controlled model access' },
  'au.gatewayText': {
    es: 'Resolución de modelo por función, cuotas, guardrails, timeouts, reintentos y trazabilidad.',
    en: 'Model resolution per feature, quotas, guardrails, timeouts, retries, and traceability.'
  },

  'au.exploreLabel': { es: '04 / EXPLORAR', en: '04 / EXPLORE' },
  'au.exploreTitle': { es: 'Más sobre AulaQuest.', en: 'More about AulaQuest.' },
  'au.sourceButton': { es: '↗ Código fuente (microservicio LLM)', en: '↗ Source code (LLM microservice)' },
  'au.demoButton': { es: '▶ Demo del producto · 3 min', en: '▶ 3-min product demo' },
  'au.presButton': { es: '▶ Presentación completa · 40 min', en: '▶ Full presentation · 40 min' },

  'pd.detailsLabel': { es: '01 / DETALLES', en: '01 / DETAILS' },
  'pd.detailsTitle': { es: 'Resumen del proyecto', en: 'Project overview' },
  'pd.stackLabel': { es: 'STACK TECNOLÓGICO', en: 'TECH STACK' },
  'pd.descLabel': { es: 'DESCRIPCIÓN', en: 'DESCRIPTION' },
  'pd.highlightsLabel': { es: '02 / DESTACADOS', en: '02 / HIGHLIGHTS' },
  'pd.highlightsTitle': { es: 'Qué se construyó', en: 'What was built' },
  'pd.exploreLabel': { es: '03 / EXPLORAR', en: '03 / EXPLORE' },
  'pd.exploreTitle': { es: 'Más sobre este proyecto.', en: 'More about this project.' },
  'pd.sourceButton': { es: '↗ Código fuente', en: '↗ Source code' },
  'pd.demoButton': { es: '▶ Demo', en: '▶ Demo' },
  'pd.presButton': { es: '▶ Presentación · 40 min', en: '▶ Presentation · 40 min' }
};

@Injectable({ providedIn: 'root' })
export class LanguageService {
  readonly language = signal<Lang>(this.initialLanguage());

  constructor() {
    this.applyDocumentLang(this.language());
  }

  private initialLanguage(): Lang {
    try {
      const stored = localStorage.getItem('portfolio-lang');
      return stored === 'en' ? 'en' : 'es';
    } catch {
      return 'es';
    }
  }

  private applyDocumentLang(lang: Lang): void {
    try {
      document.documentElement.lang = lang;
    } catch {
      // SSR / non-browser environment
    }
  }

  setLanguage(lang: Lang): void {
    this.language.set(lang);
    this.applyDocumentLang(lang);
    try {
      localStorage.setItem('portfolio-lang', lang);
    } catch {
      // ignore storage errors
    }
  }

  toggle(): void {
    this.setLanguage(this.language() === 'es' ? 'en' : 'es');
  }

  t(key: string): string {
    const entry = DICT[key];
    return entry ? entry[this.language()] : key;
  }

  pick(value: Localized): string {
    return value[this.language()];
  }
}
