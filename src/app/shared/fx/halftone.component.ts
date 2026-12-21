import { Component, input } from '@angular/core';

@Component({
  selector: 'app-halftone',
  standalone: true,
  template: `
    @if (active()) {
      <span class="fx-halftone" aria-hidden="true"></span>
    }
  `,
  styleUrl: './halftone.component.scss',
})
export class HalftoneComponent {
  readonly active = input(true);
}
