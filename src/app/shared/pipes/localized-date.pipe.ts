import { Pipe, PipeTransform } from '@angular/core';
import { format, type Locale } from 'date-fns';
import { enNZ, enUS, faIR, nl } from 'date-fns/locale';
import { localizeDigits } from '../utils/digit-localization';

const locales: Record<string, Locale> = {
  'en-US': enUS,
  'en-NZ': enNZ,
  'nl': nl,
  'fa-AF': faIR
};

@Pipe({
  name: 'localizedDate',
  standalone: true
})
export class LocalizedDatePipe implements PipeTransform {
  transform(value: Date | string | number | null | undefined, locale: string, formatString: string = 'PPPPp'): string {
    if (!value) return '';

    const date = value instanceof Date ? value : new Date(value);
    if (isNaN(date.getTime())) return '';

    const dateFnsLocale = locales[locale] || enUS;

    const formattedDate = format(date, formatString, {locale: dateFnsLocale});
    return localizeDigits(formattedDate, locale);
  }
}
