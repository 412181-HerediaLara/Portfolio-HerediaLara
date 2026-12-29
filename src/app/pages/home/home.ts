import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { LanguageService } from '../../services/language.service';
import { GradientBlobsComponent } from '../../shared/fx/gradient-blobs.component';
import { ShootingStarsComponent } from '../../shared/fx/shooting-stars.component';
import { SparklesComponent } from '../../shared/fx/sparkles.component';
import { HalftoneComponent } from '../../shared/fx/halftone.component';
import { PixelStarsComponent } from '../../shared/fx/pixel-stars.component';
import { HoloDirective } from '../../shared/fx/holo.directive';
import { ParallaxDirective } from '../../shared/fx/parallax.directive';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink, GradientBlobsComponent, ShootingStarsComponent, SparklesComponent, HalftoneComponent, PixelStarsComponent, HoloDirective, ParallaxDirective],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class HomeComponent {
  readonly lang = inject(LanguageService);
}
