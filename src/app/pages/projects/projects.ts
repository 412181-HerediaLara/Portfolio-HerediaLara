import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';

export interface ProjectItem {
  slug: string;
  code: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  role: string;
  context: string;
  stack: string[];
  highlights: string[];
  github?: string;
  demo?: string;
  presentation?: string;
  bannerClass: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './projects.html',
  styleUrls: ['./projects.scss']
})
export class ProjectsComponent implements OnInit {
  private route = inject(ActivatedRoute);

  activeSlug = signal<string | null>(null);

  projects: ProjectItem[] = [
    {
      slug: 'aula-quest',
      code: '01 / FEATURED',
      tag: 'AI ENGINEERING · CASE STUDY',
      title: 'AulaQuest',
      subtitle: 'Plataforma educativa gamificada con LLM',
      description:
        'Proyecto grupal en un curso de 100 alumnos organizados en equipos de 10 por microservicio. Fui responsable del microservicio de LLM: ingesta multiformato, RAG con embeddings locales (e5-base, ONNX) y experiencias de IA contextual.',
      role: 'Backend Developer · AI/LLM',
      context: 'UTN FRC · Proyecto integrador grupal',
      stack: ['Java 21', 'Spring Boot', 'Maven', 'Docker', 'Kafka', 'pgvector', 'ONNX', 'Angular'],
      highlights: [
        'RAG sobre archivos, imágenes, videos, links y repositorios de GitHub.',
        'Embeddings locales (e5-base, ONNX) por relación costo-calidad, sin límite de uso y con datos fuera de la nube.',
        'Chatbot, centro de ayuda con plantillas y "Mi cuaderno" estilo NotebookLM.'
      ],
      github: 'https://github.com/412181-HerediaLara/AulaQuest-LLM-microservice',
      demo: 'https://youtu.be/KdUW7zKKMUc',
      presentation: 'https://youtu.be/gnN83pAGz1g',
      bannerClass: 'banner-cobalt'
    },
    {
      slug: 'pokemon-tcg',
      code: '02 / ACADEMIC',
      tag: 'FULL STACK · WEBHOOKS',
      title: 'Pokemon TCG Online',
      subtitle: 'Juego de cartas con jugabilidad online',
      description:
        'Proyecto académico grupal con jugabilidad online y webhooks, desarrollado con Java 21, Spring Boot 3.4 y Angular 21, apoyado en flujos de desarrollo asistidos por agentes de IA.',
      role: 'Full Stack Developer',
      context: 'UTN FRC · Proyecto académico grupal',
      stack: ['Java 21', 'Spring Boot 3.4', 'Angular 21', 'Webhooks', 'Git'],
      highlights: [
        'Jugabilidad online en equipo con arquitectura backend/frontend separada.',
        'Integración de eventos mediante webhooks.',
        'Desarrollo ágil apoyado en agentes de IA.'
      ],
      bannerClass: 'banner-cyan'
    },
    {
      slug: 'cine-entradas',
      code: '03 / ACADEMIC',
      tag: 'WEB · API INTEGRATION',
      title: 'Sistema de venta de entradas de cine',
      subtitle: 'Aplicación web conectada a API REST',
      description:
        'Aplicación web desarrollada con HTML, CSS y JavaScript que consume una API para la gestión de datos de funciones y entradas, integrada con Entity Framework.',
      role: 'Web Developer',
      context: 'UTN FRC · Proyecto académico',
      stack: ['HTML', 'CSS', 'JavaScript', 'Entity Framework', 'REST API'],
      highlights: [
        'Consumo de API REST desde el frontend con JavaScript.',
        'Persistencia y gestión de datos con Entity Framework.',
        'Flujo completo de consulta y venta de entradas.'
      ],
      bannerClass: 'banner-indigo'
    },
    {
      slug: 'gestion-sucursales',
      code: '04 / ACADEMIC',
      tag: 'DESKTOP · .NET',
      title: 'Sistema de Gestión de Sucursales',
      subtitle: 'Aplicación de escritorio (WinForms)',
      description:
        'Aplicación de escritorio desarrollada con .NET Framework y programación orientada a objetos para gestionar las sucursales de un salón de belleza, incluyendo base de datos y diseño de interfaces.',
      role: 'Desktop Developer',
      context: 'UTN FRC · Proyecto académico',
      stack: ['C#', '.NET Framework', 'WinForms', 'POO', 'SQL'],
      highlights: [
        'Gestión de sucursales de un salón de belleza.',
        'Modelado orientado a objetos y conexión a base de datos.',
        'Diseño de interfaces de escritorio en Windows Forms.'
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
