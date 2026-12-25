// SPDX-License-Identifier: GPL-3.0-only
// Commercial license available at https://geoicons.io
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NgIf } from '@angular/common';
import { GeoIconBase } from '@geoicons/angular';

@Component({
  selector: 'geoicon-ht',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgIf],
  hostDirectives: [
    {
      directive: GeoIconBase,
      inputs: ['size', 'strokeWidth', 'stroke', 'fill', 'aria-label'],
    },
  ],
  template: `<svg viewBox="0 0 24 24" [attr.width]="b.size" [attr.height]="b.size" [attr.stroke]="b.stroke" [attr.stroke-width]="b.strokeWidth" [attr.fill]="b.fill" [attr.role]="b.ariaLabel ? 'img' : null" [attr.aria-labelledby]="b.ariaLabel ? b.titleId : null" [attr.aria-hidden]="b.ariaLabel ? null : 'true'"><title *ngIf="b.ariaLabel" [id]="b.titleId">{{ b.ariaLabel }}</title><path stroke-linejoin="round" d="m6.633 19.283 1.013-.764a2 2 0 0 1 1.54-.375l4.113.7c.32.053.645.056.965.006l4.295-.67a2 2 0 0 1 1.493.365l1.053.774a.6.6 0 0 0 .942-.358l.337-1.589a.6.6 0 0 0-.198-.581l-1.528-1.3a.6.6 0 0 1 .069-.965l.757-.477a1 1 0 0 0 .43-1.115l-.165-.59a1 1 0 0 1 .167-.874l.61-.803a1 1 0 0 0 .184-.805l-.615-3.018a.8.8 0 0 0-.69-.635l-3.023-.358a3 3 0 0 1-1.01-.307L15.284 4.48a3 3 0 0 0-1.457-.326l-2.208.07a2 2 0 0 0-.88.235l-1.353.723a1 1 0 0 0-.482 1.184l.06.192a1 1 0 0 0 1.064.692l1.258-.139a2 2 0 0 1 1.236.266l1.457.86a1 1 0 0 1 .45 1.148l-.443 1.477a1 1 0 0 0 .373 1.098l2.516 1.814a1 1 0 0 1 .306 1.265l-.039.076a1 1 0 0 1-.615.508l-1.606.461a3 3 0 0 1-1.226.09l-7.99-1.07a3 3 0 0 1-1.06-.35l-.467-.26a2 2 0 0 0-1.953.006l-.214.12a1 1 0 0 0-.495.699l-.166.946a1 1 0 0 0 .673 1.124l1.322.433c.362.119.697.305.99.55l1.054.881a1 1 0 0 0 1.244.031Zm3.188-6.16 2.672 1.21a.815.815 0 0 0 .678-1.482l-2.663-1.23a.826.826 0 1 0-.687 1.502Z"/></svg>`,
})
export class Ht {
  protected readonly b = inject(GeoIconBase);
}
