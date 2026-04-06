import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';
import { LocalizedDatePipe } from '../../shared/pipes/localized-date.pipe';
import { LocalizedNumberPipe } from '../../shared/pipes/localized-number.pipe';
import { RelativeTimePipe } from '../../shared/pipes/relative-time.pipe';

@Component({
  selector: 'app-page1',
  imports: [RouterLink, TranslocoPipe, LocalizedNumberPipe, LocalizedDatePipe, RelativeTimePipe],
  templateUrl: './page1.html',
  styleUrl: './page1.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class Page1 {
  protected readonly translocoService = inject(TranslocoService);
  protected readonly someValue = 1234.56;
  protected readonly currentDate = new Date();
  protected readonly pastDate = new Date(Date.now() - 1000 * 60 * 60 * 24 * 3);
}
