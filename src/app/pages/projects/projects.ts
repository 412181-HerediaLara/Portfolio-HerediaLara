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
    },
    {
      slug: 'cine-entradas',
      code: { es: '03 / ACADÉMICO', en: '03 / ACADEMIC' },
      tag: { es: 'WEB · INTEGRACIÓN DE API', en: 'WEB · API INTEGRATION' },
      title: { es: 'Sistema de venta de entradas de cine', en: 'Cinema Ticket Sales System' },
      subtitle: { es: 'Aplicación web conectada a API REST', en: 'Web application connected to a REST API' },
      description: {
        es: 'Aplicación web desarrollada con HTML, CSS y JavaScript que consume una API para la gestión de datos de funciones y entradas, integrada con Entity Framework.',
        en: 'Web application built with HTML, CSS, and JavaScript that consumes an API to manage showtime and ticket data, integrated with Entity Framework.'
      },
      role: { es: 'Desarrolladora Web', en: 'Web Developer' },
      context: { es: 'UTN FRC · Proyecto académico', en: 'UTN FRC · Academic project' },
      stack: ['HTML', 'CSS', 'JavaScript', 'Entity Framework', 'REST API'],
      highlights: [
        {
          es: 'Consumo de API REST desde el frontend con JavaScript.',
          en: 'REST API consumption from the frontend with JavaScript.'
        },
        {
          es: 'Persistencia y gestión de datos con Entity Framework.',
          en: 'Data persistence and management with Entity Framework.'
        },
        {
          es: 'Flujo completo de consulta y venta de entradas.',
          en: 'Complete flow for ticket lookup and sales.'
        }
      ],
      bannerClass: 'banner-indigo'
    },
    {
      slug: 'gestion-sucursales',
      code: { es: '04 / ACADÉMICO', en: '04 / ACADEMIC' },
      tag: { es: 'ESCRITORIO · .NET', en: 'DESKTOP · .NET' },
      title: { es: 'Sistema de Gestión de Sucursales', en: 'Branch Management System' },
      subtitle: { es: 'Aplicación de escritorio (WinForms)', en: 'Desktop application (WinForms)' },
      description: {
        es: 'Aplicación de escritorio desarrollada con .NET Framework y programación orientada a objetos para gestionar las sucursales de un salón de belleza, incluyendo base de datos y diseño de interfaces.',
        en: 'Desktop application built with .NET Framework and object-oriented programming to manage the branches of a beauty salon, including a database and interface design.'
      },
      role: { es: 'Desarrolladora de Escritorio', en: 'Desktop Developer' },
      context: { es: 'UTN FRC · Proyecto académico', en: 'UTN FRC · Academic project' },
      stack: ['C#', '.NET Framework', 'WinForms', 'POO', 'SQL'],
      highlights: [
        {
          es: 'Gestión de sucursales de un salón de belleza.',
          en: 'Management of the branches of a beauty salon.'
        },
        {
          es: 'Modelado orientado a objetos y conexión a base de datos.',
          en: 'Object-oriented modeling and database connection.'
        },
        {
          es: 'Diseño de interfaces de escritorio en Windows Forms.',
          en: 'Desktop interface design in Windows Forms.'
        }
      ],
      bannerClass: 'banner-slate'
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
