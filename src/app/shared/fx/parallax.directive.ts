import { Directive, ElementRef, Input, inject } from '@angular/core';

/**
 * Parallax decorativo por puntero para la carta del hero.
 * Solo escribe variables CSS en el host; el movimiento se aplica con `translate`.
 */
@Directive({
  selector: '[appParallax]',
  standalone: true,
  host: {
    '(pointermove)': 'onMove($event)',
    '(pointerleave)': 'onLeave()'
  }
})
export class ParallaxDirective {
  private readonly el = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  private readonly reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  enabled = true;

  @Input()
  set appParallax(value: boolean | '') {
    this.enabled = value !== false;
    if (!this.enabled) {
      this.onLeave();
    }
  }

  onMove(event: PointerEvent): void {
    if (!this.enabled || !this.finePointer.matches || this.reducedMotion.matches) {
      return;
    }

    const host = this.el.nativeElement;
    const rect = host.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * 2;

    host.style.setProperty('--parallax-x', Math.max(-1, Math.min(1, x)).toFixed(3));
    host.style.setProperty('--parallax-y', Math.max(-1, Math.min(1, y)).toFixed(3));
  }

  onLeave(): void {
    const style = this.el.nativeElement.style;
    style.setProperty('--parallax-x', '0');
    style.setProperty('--parallax-y', '0');
  }
}
