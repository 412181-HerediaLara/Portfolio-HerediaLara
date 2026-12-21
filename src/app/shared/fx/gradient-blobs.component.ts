/* Adapted from "Generative Gradient Blobs" by Yoav Kadosh
   https://codepen.io/ykadosh/pen/XWqKyqg
   MIT License — Copyright (c) 2026 Yoav Kadosh */

import { Component, input } from '@angular/core';

interface BlobOrb {
  x: number;
  y: number;
  r: number;
  grad: string;
  tx: number;
  ty: number;
  duration: number;
}

@Component({
  selector: 'app-gradient-blobs',
  standalone: true,
  template: `
    @if (active()) {
      <svg
        class="fx-blobs__svg"
        viewBox="0 0 1000 1000"
        preserveAspectRatio="xMinYMin slice"
        aria-hidden="true"
        focusable="false"
      >
        <defs>
          <filter [attr.id]="uid + '-gooey'">
            <feGaussianBlur in="SourceGraphic" stdDeviation="25" result="blur" />
            <feColorMatrix in="blur" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 100 -5" result="goo" />
            <feComposite in="SourceGraphic" in2="goo" operator="atop" />
          </filter>
          <filter [attr.id]="uid + '-blur'" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="20" />
          </filter>
          @for (g of gradients; track g.id) {
            <linearGradient [attr.id]="uid + '-grad-' + g.id" x1="70%" x2="0%" y1="70%" y2="0%">
              <stop offset="0%" [style.stop-color]="g.to" stop-opacity="1" />
              <stop offset="100%" [style.stop-color]="g.from" stop-opacity="1" />
            </linearGradient>
          }
        </defs>
        <g [attr.filter]="'url(#' + uid + '-blur)'">
          <g [attr.filter]="'url(#' + uid + '-gooey)'">
            @for (orb of orbs; track $index) {
              <circle
                class="fx-blobs__orb"
                [attr.cx]="orb.x"
                [attr.cy]="orb.y"
                [attr.r]="orb.r"
                [attr.fill]="'url(#' + uid + '-grad-' + orb.grad + ')'"
                [style.--duration]="orb.duration + 's'"
                [style.--tx]="orb.tx + 'px'"
                [style.--ty]="orb.ty + 'px'"
              />
            }
          </g>
        </g>
      </svg>
    }
  `,
  styleUrl: './gradient-blobs.component.scss',
})
export class GradientBlobsComponent {
  private static nextId = 0;

  readonly active = input(true);
  protected readonly uid = `fx-blobs-${++GradientBlobsComponent.nextId}`;

  protected readonly gradients = [
    { id: 'a', from: 'var(--cobalt-600)', to: 'var(--sky-500)' },
    { id: 'b', from: 'var(--sky-500)', to: 'var(--periwinkle-300)' },
    { id: 'c', from: 'var(--ice-200)', to: 'var(--sky-500)' },
    { id: 'd', from: 'var(--cyan-300)', to: 'var(--cobalt-600)' },
  ];

  protected readonly orbs: BlobOrb[] = [
    { x: 120, y: 160, r: 150, grad: 'a', tx: 200, ty: 160, duration: 18 },
    { x: 820, y: 120, r: 170, grad: 'b', tx: -160, ty: 180, duration: 22 },
    { x: 480, y: 520, r: 130, grad: 'c', tx: 140, ty: -160, duration: 17 },
    { x: 900, y: 760, r: 150, grad: 'd', tx: -220, ty: -120, duration: 20 },
    { x: 160, y: 820, r: 140, grad: 'a', tx: 180, ty: -150, duration: 19 },
    { x: 620, y: 900, r: 110, grad: 'b', tx: -120, ty: -180, duration: 15 },
    { x: 300, y: 380, r: 90, grad: 'c', tx: 220, ty: 120, duration: 14 },
    { x: 700, y: 360, r: 100, grad: 'd', tx: -160, ty: 160, duration: 16 },
    { x: 520, y: 140, r: 90, grad: 'c', tx: 180, ty: 120, duration: 13 },
  ];
}
