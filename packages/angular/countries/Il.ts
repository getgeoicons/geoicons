// SPDX-License-Identifier: GPL-3.0-only
// Commercial license available at https://geoicons.io
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NgIf } from '@angular/common';
import { GeoIconBase } from '@geoicons/angular';

@Component({
  selector: 'geoicon-il',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgIf],
  hostDirectives: [
    {
      directive: GeoIconBase,
      inputs: ['size', 'strokeWidth', 'stroke', 'fill', 'aria-label'],
    },
  ],
  template: `<svg viewBox="0 0 24 24" [attr.width]="b.size" [attr.height]="b.size" [attr.stroke]="b.stroke" [attr.stroke-width]="b.strokeWidth" [attr.fill]="b.fill" [attr.role]="b.ariaLabel ? 'img' : null" [attr.aria-labelledby]="b.ariaLabel ? b.titleId : null" [attr.aria-hidden]="b.ariaLabel ? null : 'true'"><title *ngIf="b.ariaLabel" [id]="b.titleId">{{ b.ariaLabel }}</title><path stroke-linejoin="round" d="m9.587 11.127-.083-.304a1.5 1.5 0 0 1 .06-.965l1.07-2.593a5 5 0 0 0 .26-.833l.602-2.741a.8.8 0 0 1 .867-.624l1.026.111a.6.6 0 0 0 .634-.407l.267-.802a.6.6 0 0 1 .695-.397l.682.146a.6.6 0 0 1 .465.698l-.78 4.144a.6.6 0 0 1-.838.435l-.893-.404a.75.75 0 0 0-1.011.421l-.425 1.138a1 1 0 0 0-.01.67l.449 1.319a.55.55 0 0 1-.048.458l-.692 1.163a.6.6 0 0 0 .61.9l1.404-.224a.5.5 0 0 1 .559.634l-2.662 9.15a.3.3 0 0 1-.567.026l-3.272-8.262a.8.8 0 0 1 .184-.866l1.235-1.21a.8.8 0 0 0 .212-.781Z"/></svg>`,
})
export class Il {
  protected readonly b = inject(GeoIconBase);
}
