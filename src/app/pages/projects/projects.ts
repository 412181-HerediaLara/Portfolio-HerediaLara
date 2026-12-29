import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { LanguageService, Localized } from '../../services/language.service';
import { HoloDirective } from '../../shared/fx/holo.directive';

export interface ProjectItem {
  slug: string;
  code: Localized;
  tag: Localized;
  title: Localized;
  subtitle: Localized;
  description: Localized;
  role: Localized;
  context: Localized;
  stack: string[];
  highlights: Localized[];
  github?: string;
  demo?: string;
  presentation?: string;
  bannerClass: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, RouterLink, HoloDirective],
  templateUrl: './projects.html',
  styleUrls: ['./projects.scss']
})
export class ProjectsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  readonly lang = inject(LanguageService);

  activeSlug = signal<string | null>(null);

  projects: ProjectItem[] = [
    {
      slug: 'aula-quest',
      code: { es: '01 / DESTACADO', en: '01 / FEATURED' },
      tag: { es: 'IA APLICADA · CASO DE ESTUDIO', en: 'APPLIED AI · CASE STUDY' },
      title: { es: 'AulaQuest', en: 'AulaQuest' },
      subtitle: { es: 'Plataforma educativa gamificada con LLM', en: 'Gamified learning platform with LLM' },
      description: {
        es: 'Proyecto grupal en un curso de 100 alumnos organizados en equipos de 10 por microservicio. Fui responsable del microservicio de LLM: ingesta multiformato, RAG con embeddings locales (e5-base, ONNX) y experiencias de IA contextual.',
        en: 'Group project in a 100-student course organized into teams of 10 per microservice. I was responsible for the LLM microservice: multiformat ingestion, RAG with local embeddings (e5-base, ONNX), and contextual AI experiences.'
      },
      role: { es: 'Desarrolladora Backend · IA/LLM', en: 'Backend Developer · AI/LLM' },
      context: { es: 'UTN FRC · Proyecto integrador grupal', en: 'UTN FRC · Group integrative project' },
      stack: ['Java 21', 'Spring Boot', 'Maven', 'Docker', 'Kafka', 'pgvector', 'ONNX', 'Angular'],
      highlights: [
        {
          es: 'RAG sobre archivos, imágenes, videos, links y repositorios de GitHub.',
          en: 'RAG over files, images, videos, links, and GitHub repositories.'
        },
        {
          es: 'Embeddings locales (e5-base, ONNX) por relación costo-calidad, sin límite de uso y con datos fuera de la nube.',
          en: 'Local embeddings (e5-base, ONNX) for cost-quality balance, with no usage limits and data kept outside the cloud.'
        },
        {
          es: 'Chatbot, centro de ayuda con plantillas y "Mi cuaderno" estilo NotebookLM.',
          en: 'Chatbot, help center with templates, and "My notebook" in NotebookLM style.'
        }
      ],
      github: 'https://github.com/412181-HerediaLara/AulaQuest-LLM-microservice',
      demo: 'https://youtu.be/KdUW7zKKMUc',
      presentation: 'https://youtu.be/gnN83pAGz1g',
      bannerClass: 'banner-cobalt'
    },
    {
      slug: 'pokemon-tcg',
      code: { es: '02 / ACADÉMICO', en: '02 / ACADEMIC' },
      tag: { es: 'STACK COMPLETO · TIEMPO REAL', en: 'FULL STACK · REAL-TIME' },
      title: { es: 'Pokemon TCG Online', en: 'Pokemon TCG Online' },
      subtitle: { es: 'Juego de cartas Pokémon con motor de reglas y multijugador en tiempo real', en: 'Pokémon card game with a rules engine and real-time multiplayer' },
      description: {
        es: 'Proyecto integrador grupal de Programación III: una versión digital del Pokémon TCG con backend en Java 21 y Spring Boot 3.4, frontend en Angular 22 y sincronización en tiempo real entre jugadores mediante WebSocket/STOMP. El sistema cubre autenticación, catálogo de cartas, construcción de mazos, lobby, tablero de juego, motor de reglas (turnos, energía, evoluciones, ataques, retiradas, premios y condiciones de victoria) y niebla de guerra. Me desempeñé como desarrolladora full stack: modelé el dominio y el catálogo de cartas en backend, implementé las acciones principales del juego con validación server-side, y en frontend desarrollé el Deck Builder, el Reglamento interactivo y el campo de jugador del tablero, con foco en rendimiento y diseño responsive. El trabajo se organizó con ramas y pull requests, apoyado en flujos de desarrollo asistidos por agentes de IA.',
        en: 'Group capstone project for Programming III: a digital version of the Pokémon TCG with a Java 21 + Spring Boot 3.4 backend, an Angular 22 frontend, and real-time multiplayer synchronization through WebSocket/STOMP. The system covers authentication, card catalog, deck building, lobby, game board, a rules engine (turns, energy, evolutions, attacks, retreats, prizes, and victory conditions), and fog of war. I worked as a full stack developer: I modeled the card domain and catalog on the backend, implemented the main game actions with server-side validation, and on the frontend built the Deck Builder, the interactive Rulebook, and the player field of the board, focusing on performance and responsive design. Work was organized with branches and pull requests, supported by AI-agent-assisted development workflows.'
      },
      role: { es: 'Desarrolladora Full Stack', en: 'Full Stack Developer' },
      context: { es: 'UTN FRC · Proyecto académico grupal · 7 integrantes · 2026', en: 'UTN FRC · Group academic project · 7 members · 2026' },
      stack: ['Java 21', 'Spring Boot 3.4', 'Spring Data JPA', 'Maven', 'Angular 22', 'TypeScript', 'Signals', 'Tailwind CSS', 'WebSocket/STOMP', 'Git'],
      highlights: [
        {
          es: 'Catálogo de cartas en backend: dominio y entidades JPA con herencia (Pokémon, Entrenador, Energía y Ataques), DTOs, repositorios, búsqueda combinada con Specifications, paginación, caché Caffeine y detección de energías básicas.',
          en: 'Backend card catalog: domain and inherited JPA entities (Pokémon, Trainer, Energy, and Attacks), DTOs, repositories, combined search with Specifications, pagination, Caffeine cache, and basic-energy detection.'
        },
        {
          es: 'Acciones de juego en backend: MainActionService y PokemonSwitchService para jugar Pokémon básicos, adjuntar energía (1 por turno), evolucionar, usar entrenadores y herramientas, declarar ataques, promover de la banca y retirar pagando su coste, todo validado antes de mutar el estado con MoveValidator.',
          en: 'Backend game actions: MainActionService and PokemonSwitchService to play Basic Pokémon, attach energy (once per turn), evolve, play Trainers and Tools, declare attacks, promote from the bench, and retreat by paying its cost, all validated through MoveValidator before mutating state.'
        },
        {
          es: 'Deck Builder en Angular con signals y computed: explorador de cartas con filtros por tipo y etapa, búsqueda con debounce y paginación; validación en vivo de las reglas del mazo (60 cartas, máximo 4 copias, 1 ACE SPEC, al menos un Pokémon Básico); edición y guardado de mazos contra la API e import/export por código base64.',
          en: 'Angular Deck Builder with signals and computed: card explorer with filters by type and stage, debounced search, and pagination; live deck-rule validation (60 cards, max 4 copies, 1 ACE SPEC, at least one Basic Pokémon); deck editing and saving through the API, plus base64 deck-code import/export.'
        },
        {
          es: 'Reglamento interactivo y tablero: rulebook con categorías, acordeones, secciones ilustradas e i18n; campo de jugador con Pokémon activo, banca, mano, premios y descartes, y modal de detalle de carta con efecto holográfico.',
          en: 'Interactive rulebook and board: a rulebook with categories, accordions, illustrated sections, and i18n; a player field with active Pokémon, bench, hand, prizes, and discard piles, plus a card-detail modal with a holo effect.'
        },
        {
          es: 'Retos técnicos resueltos: doble validación de reglas de mazo (frontend para feedback instantáneo y backend como fuente de verdad), detección de energía básica con fallback por nombre y sincronización multijugador sin exponer mano, mazo ni premios del rival.',
          en: 'Technical challenges solved: double deck-rule validation (frontend for instant feedback and backend as source of truth), basic-energy detection with name-based fallback, and multiplayer synchronization without exposing the opponent\'s hand, deck, or prizes.'
        },
        {
          es: 'Rendimiento y trabajo en equipo: lazy loading de imágenes con IntersectionObserver, optimización de estilos y layout responsive; 39 commits y 9 pull requests sobre rama propia, apoyados en agentes de IA.',
          en: 'Performance and teamwork: image lazy loading with IntersectionObserver, style and responsive layout optimization; 39 commits and 9 pull requests on a feature branch, supported by AI agents.'
        }
      ],
      github: 'https://github.com/412181-HerediaLara/Pokemon-TCG-UTN',
      bannerClass: 'banner-cyan'
    }
  ];

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      this.activeSlug.set(params.get('slug'));
      if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    });
  }

  get activeProject(): ProjectItem | undefined {
    const slug = this.activeSlug();
    if (!slug) return undefined;
    return this.projects.find(p => p.slug === slug);
  }
}
