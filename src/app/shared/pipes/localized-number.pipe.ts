import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'localizedNumber',
  standalone: true
})
export class LocalizedNumberPipe implements PipeTransform {
  transform(value: number | string | null | undefined, locale: string, digitsInfo?: string): string {
    if (value === null || value === undefined) return '';

    const number = typeof value === 'string' ? parseFloat(value) : value;
    if (isNaN(number)) return '';

    let minimumFractionDigits = 0;
    let maximumFractionDigits = 3;

    if (digitsInfo) {
      const parts = digitsInfo.match(/^(\d+)\.(\d+)-(\d+)$/);
      if (parts) {
        minimumFractionDigits = parseInt(parts[2], 10);
        maximumFractionDigits = parseInt(parts[3], 10);
      }
    }

    return new Intl.NumberFormat(locale, {
      minimumFractionDigits,
      maximumFractionDigits,
      useGrouping: true
    }).format(number);
  }
}
