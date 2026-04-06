import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { LocalizedNumberPipe } from '../../shared/pipes/localized-number.pipe';

@Component({
  selector: 'app-page2',
  imports: [RouterLink, TranslocoPipe, LocalizedNumberPipe],
  templateUrl: './page2.html',
  styleUrl: './page2.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Page2 {
  protected readonly translocoService = inject(TranslocoService);
  protected readonly population = 1234567;
}
