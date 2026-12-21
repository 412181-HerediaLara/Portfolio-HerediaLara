import { Component, input } from '@angular/core';

@Component({
  selector: 'app-pixel-stars',
  standalone: true,
  template: `
    @if (active()) {
      <svg
        class="fx-pixel-star"
        [class.fx-pixel-star--b]="variant() === 2"
        viewBox="0 0 11 11"
        fill="currentColor"
        aria-hidden="true"
        focusable="false"
      >
        <rect x="5" y="0" width="1" height="3" />
        <rect x="5" y="8" width="1" height="3" />
        <rect x="0" y="5" width="3" height="1" />
        <rect x="8" y="5" width="3" height="1" />
        <rect x="4" y="4" width="3" height="3" />
      </svg>
    }
  `,
  styleUrl: './pixel-stars.component.scss',
})
export class PixelStarsComponent {
  readonly active = input(true);
  readonly variant = input<1 | 2>(1);
}
