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
      tag: { es: 'STACK COMPLETO · WEBHOOKS', en: 'FULL STACK · WEBHOOKS' },
      title: { es: 'Pokemon TCG Online', en: 'Pokemon TCG Online' },
      subtitle: { es: 'Juego de cartas con jugabilidad online', en: 'Card game with online gameplay' },
      description: {
        es: 'Proyecto académico grupal con jugabilidad online y webhooks, desarrollado con Java 21, Spring Boot 3.4 y Angular 21, apoyado en flujos de desarrollo asistidos por agentes de IA.',
        en: 'Group academic project with online gameplay and webhooks, built with Java 21, Spring Boot 3.4, and Angular 21, supported by AI-agent-assisted development workflows.'
      },
      role: { es: 'Desarrolladora Full Stack', en: 'Full Stack Developer' },
      context: { es: 'UTN FRC · Proyecto académico grupal', en: 'UTN FRC · Group academic project' },
      stack: ['Java 21', 'Spring Boot 3.4', 'Angular 21', 'Webhooks', 'Git'],
      highlights: [
        {
          es: 'Jugabilidad online en equipo con arquitectura backend/frontend separada.',
          en: 'Online team gameplay with a separated backend/frontend architecture.'
        },
        {
          es: 'Integración de eventos mediante webhooks.',
          en: 'Event integration through webhooks.'
        },
        {
          es: 'Desarrollo ágil apoyado en agentes de IA.',
          en: 'Agile development supported by AI agents.'
        }
      ],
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
