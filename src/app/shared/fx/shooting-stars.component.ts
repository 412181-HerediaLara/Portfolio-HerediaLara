/* Adapted from "Only CSS: Shooting Star" by Yusuke Nakaya
   https://codepen.io/YusukeNakaya/pen/XyOaBj
   MIT License — Copyright (c) 2026 Yusuke Nakaya */

import { Component, computed, input } from '@angular/core';

@Component({
  selector: 'app-shooting-stars',
  standalone: true,
  template: `
    @if (active()) {
      <div class="fx-stars" aria-hidden="true">
        @for (i of items(); track i) {
          <span class="fx-star"><span class="fx-star__tail"></span></span>
        }
      </div>
    }
  `,
  styleUrl: './shooting-stars.component.scss',
})
export class ShootingStarsComponent {
  readonly active = input(true);
  readonly count = input(6);
  protected readonly items = computed(() => Array.from({ length: this.count() }, (_, i) => i));
}
