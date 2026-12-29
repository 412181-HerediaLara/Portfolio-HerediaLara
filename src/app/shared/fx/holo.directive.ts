import { Directive, ElementRef, Input, inject } from '@angular/core';

/**
 * Efecto holográfico tipo foil para tarjetas.
 * Adaptado de "Transparent Holographic Credit Card" de Simey
 * (https://codepen.io/simeydotme/pen/PrQKgoM), licencia MIT.
 * Implementación propia con variables CSS, sin librerías externas.
 */
@Directive({
  selector: '[appHolo]',
  standalone: true,
  host: {
    '[class.fx-holo]': 'enabled',
    '(pointermove)': 'onMove($event)',
    '(pointerleave)': 'onLeave()'
  }
})
export class HoloDirective {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  private readonly reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  enabled = true;

  @Input()
  set appHolo(value: boolean | '') {
    this.enabled = value !== false;
    if (!this.enabled) {
      this.reset();
    }
  }

  onMove(event: PointerEvent): void {
    if (!this.enabled || !this.finePointer.matches || this.reducedMotion.matches) {
      return;
    }

    const host = this.el.nativeElement;
    const rect = host.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (event.clientX - rect.left) / rect.width));
    const y = Math.min(1, Math.max(0, (event.clientY - rect.top) / rect.height));

    host.style.setProperty('--holo-px', `${(x * 100).toFixed(2)}%`);
    host.style.setProperty('--holo-py', `${(y * 100).toFixed(2)}%`);
    host.style.setProperty('--holo-rx', `${((x - 0.5) * 7).toFixed(2)}deg`);
    host.style.setProperty('--holo-ry', `${((0.5 - y) * 7).toFixed(2)}deg`);
    host.style.setProperty('--holo-op', '0.6');
  }

  onLeave(): void {
    this.reset();
  }

  private reset(): void {
    const style = this.el.nativeElement.style;
    style.removeProperty('--holo-px');
    style.removeProperty('--holo-py');
    style.removeProperty('--holo-rx');
    style.removeProperty('--holo-ry');
    style.setProperty('--holo-op', '0');
  }
}
