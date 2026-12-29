import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GradientBlobsComponent } from '../../shared/fx/gradient-blobs.component';
import { ShootingStarsComponent } from '../../shared/fx/shooting-stars.component';
import { SparklesComponent } from '../../shared/fx/sparkles.component';
import { HalftoneComponent } from '../../shared/fx/halftone.component';
import { PixelStarsComponent } from '../../shared/fx/pixel-stars.component';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [CommonModule, FormsModule, GradientBlobsComponent, ShootingStarsComponent, SparklesComponent, HalftoneComponent, PixelStarsComponent],
  templateUrl: './contact.html',
  styleUrl: './contact.scss'
})
export class ContactComponent {
  formData = {
    name: '',
    email: '',
    message: ''
  };

  submitForm() {
    console.log('Formulario enviado:', this.formData);
  }
}