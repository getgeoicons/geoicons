// SPDX-License-Identifier: GPL-3.0-only
// Commercial license available at https://geoicons.io
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NgIf } from '@angular/common';
import { GeoIconBase } from '@geoicons/angular';

@Component({
  selector: 'geoicon-hu',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgIf],
  hostDirectives: [
    {
      directive: GeoIconBase,
      inputs: ['size', 'strokeWidth', 'stroke', 'fill', 'aria-label'],
    },
  ],
  template: `<svg viewBox="0 0 24 24" [attr.width]="b.size" [attr.height]="b.size" [attr.stroke]="b.stroke" [attr.stroke-width]="b.strokeWidth" [attr.fill]="b.fill" [attr.role]="b.ariaLabel ? 'img' : null" [attr.aria-labelledby]="b.ariaLabel ? b.titleId : null" [attr.aria-hidden]="b.ariaLabel ? null : 'true'"><title *ngIf="b.ariaLabel" [id]="b.titleId">{{ b.ariaLabel }}</title><path stroke-linejoin="round" d="m9.046 18.16 2.08-1.061a4 4 0 0 1 2.12-.427l1.675.127a2 2 0 0 0 1.35-.395l.798-.598c.262-.197.471-.454.61-.75l2.206-4.7a2 2 0 0 1 1.524-1.129l.143-.02a1 1 0 0 0 .681-.424l.122-.177a.8.8 0 0 0-.196-1.105l-1.483-1.054a1 1 0 0 0-.844-.15l-.323.09a1 1 0 0 1-.88-.175l-.674-.525a1 1 0 0 0-.63-.21l-1.792.028a1 1 0 0 0-.82.45l-.582.885a1 1 0 0 1-1.12.408l-.81-.24a1 1 0 0 0-.66.032l-1.383.56a1 1 0 0 0-.595.68l-.021.085a1 1 0 0 1-.817.741l-1.028.159a2 2 0 0 1-1.733-.577l-.182-.186a.8.8 0 0 0-1.271.173l-.148.266a.8.8 0 0 1-.942.376l-.185-.06a.8.8 0 0 0-1.042.788l.036 1.165a2 2 0 0 1-.279 1.083l-.36.607a1 1 0 0 0 .144 1.208l2.619 2.688a4 4 0 0 0 1.687 1.03l1.507.465a2 2 0 0 0 1.498-.13Z"/></svg>`,
})
export class Hu {
  protected readonly b = inject(GeoIconBase);
}
