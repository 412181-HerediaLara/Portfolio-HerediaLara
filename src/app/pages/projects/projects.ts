import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Project {
  id: number;
  title: string;
  description: string;
  tech: string[];
  image: string;
  link: string;
  github: string;
}

@Component({
  selector: 'app-projects',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './projects.html',
  styleUrl: './projects.scss'
})
export class ProjectsComponent {
  projects: Project[] = [
    {
      id: 1,
      title: 'Portfolio Y2K Chrome',
      description: 'Un portfolio interactivo con estilos Y2K y Dreamy Chrome, usando Angular 20 con Signals y Componentes Standalone.',
      tech: ['Angular', 'TypeScript', 'Tailwind CSS 4', 'Node.js'],
      image: 'https://images.unsplash.com/wallpapers?size=large&orientation=landscape',
      link: '#',
      github: 'https://github.com'
    },
    {
      id: 2,
      title: 'App de Tareas Retro',
      description: 'Aplicación de gestión de tareas con interfaz retro Y2K y animaciones fluídas.',
      tech: ['Angular', 'RxJS', 'CSS Animations'],
      image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&h=300&fit=crop',
      link: '#',
      github: 'https://github.com'
    },
    {
      id: 3,
      title: 'Dashboard Neon',
      description: 'Dashboard de administración con tema neon y efectos de brillo.',
      tech: ['Angular', 'Chart.js', 'Tailwind CSS'],
      image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=400&h=300&fit=crop',
      link: '#',
      github: 'https://github.com'
    }
  ];

  trackById(index: number, item: Project): number {
    return item.id;
  }
}