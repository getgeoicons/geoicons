// SPDX-License-Identifier: GPL-3.0-only
// Commercial license available at https://geoicons.io
import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { NgIf } from '@angular/common';
import { GeoIconBase } from '@geoicons/angular';

@Component({
  selector: 'geoicon-id',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [NgIf],
  hostDirectives: [
    {
      directive: GeoIconBase,
      inputs: ['size', 'strokeWidth', 'stroke', 'fill', 'aria-label'],
    },
  ],
  template: `<svg viewBox="0 0 24 24" [attr.width]="b.size" [attr.height]="b.size" [attr.stroke]="b.stroke" [attr.stroke-width]="b.strokeWidth" [attr.fill]="b.fill" [attr.role]="b.ariaLabel ? 'img' : null" [attr.aria-labelledby]="b.ariaLabel ? b.titleId : null" [attr.aria-hidden]="b.ariaLabel ? null : 'true'"><title *ngIf="b.ariaLabel" [id]="b.titleId">{{ b.ariaLabel }}</title><path stroke-linejoin="round" d="m3.163 10.703 1.347 1.905c.087.122.2.225.33.299l.085.047a1.02 1.02 0 0 0 1.391-.388l.117-.207a1.02 1.02 0 0 0-.03-1.05l-.64-1.001a2 2 0 0 0-.508-.544l-3.053-2.25a.629.629 0 0 0-.865.897zm9.027-1.888a.79.79 0 0 1 .246.866l-.18.523a4 4 0 0 1-.422.876l-.493.772a1.02 1.02 0 0 1-1.056.452L9.247 12.1a1.02 1.02 0 0 1-.79-.74l-.305-1.15a.612.612 0 0 1 .562-.768l1.396-.066a1 1 0 0 0 .54-.185l.585-.412a.79.79 0 0 1 .955.035Zm-2.633 7.491 1.504.203a.918.918 0 1 0 .122-1.828h-.777q-.357 0-.701-.098l-1.273-.364a.825.825 0 0 0-.508 1.57l1 .362q.308.111.633.155Zm10.902-2.136-.06.714a.61.61 0 0 0 .51.655l1.178.197a.612.612 0 0 0 .713-.604v-2.634a.61.61 0 0 0-.324-.54l-3.007-1.607a.837.837 0 0 0-.986 1.33l1.68 1.682c.213.213.321.508.296.807Zm-4.555-1.537-.436-.645c-.25-.37-.23-.86.048-1.209l.469-.585a.306.306 0 0 0-.286-.494l-1.09.168a1.02 1.02 0 0 0-.845.805l-.35 1.732a.61.61 0 0 0 .61.733l1.632-.028a.306.306 0 0 0 .248-.477Zm-1.316 2.349 2.244-.255a.816.816 0 1 1 .184 1.622l-2.244.255a.816.816 0 1 1-.184-1.622Z"/></svg>`,
})
export class Id {
  protected readonly b = inject(GeoIconBase);
}
