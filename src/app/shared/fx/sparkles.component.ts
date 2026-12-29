import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-sparkles',
  standalone: true,
  template: `
    @if (active()) {
      <div class="fx-sparkles" aria-hidden="true">
        @for (i of items(); track i) {
          <svg class="fx-sparkle" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M12 0l2.2 9.8L24 12l-9.8 2.2L12 24l-2.2-9.8L0 12l9.8-2.2z" />
          </svg>
        }
      </div>
    }
  `,
  styleUrl: './sparkles.component.scss',
})
export class SparklesComponent {
  readonly active = input(true);
  readonly count = input(5);
  protected readonly items = computed(() => Array.from({ length: this.count() }, (_, i) => i));
}
