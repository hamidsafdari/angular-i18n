import { registerLocaleData } from '@angular/common';
import localeEnNz from '@angular/common/locales/en-NZ';
import localeFaAf from '@angular/common/locales/fa-AF';
import localeNl from '@angular/common/locales/nl';
import { ChangeDetectionStrategy, Component, effect, inject, Renderer2, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { TranslocoPipe, TranslocoService } from '@jsverse/transloco';

registerLocaleData(localeNl, 'nl');
registerLocaleData(localeEnNz, 'en-NZ');
registerLocaleData(localeFaAf, 'fa-AF');

const PERSIST_LANG_KEY = 'app-selected-lang';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, TranslocoPipe],
  templateUrl: './app.html',
  styleUrl: './app.css',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class App {
  private readonly translocoService = inject(TranslocoService);
  private readonly renderer = inject(Renderer2);

  protected readonly title = signal('angular-i18n');
  protected readonly availableLangs = [
    { code: 'en-US', name: 'English (US)' },
    { code: 'en-NZ', name: 'English (NZ)' },
    { code: 'nl', name: 'Nederlands' },
    { code: 'fa-AF', name: 'دری' }
  ];
  protected readonly activeLang = signal(this.translocoService.getActiveLang());
  private readonly direction = toSignal(this.translocoService.selectTranslate<string>('dir'));

  constructor() {
    const savedLang = localStorage.getItem(PERSIST_LANG_KEY);
    let initialLang = 'en-US';
    const langCodes = this.availableLangs.map(l => l.code);

    if (savedLang && langCodes.includes(savedLang)) {
      initialLang = savedLang;
    } else {
      const browserLangs = navigator.languages || [navigator.language];
      const matchedLang = browserLangs
        .map(lang => {
          if (langCodes.includes(lang)) return lang;
          const shortLang = lang.split('-')[0];
          if (langCodes.includes(shortLang)) return shortLang;
          return null;
        })
        .find(lang => lang !== null);

      if (matchedLang) {
        initialLang = matchedLang;
      }
    }

    this.translocoService.setActiveLang(initialLang);
    this.activeLang.set(initialLang);

    effect(() => {
      const currentLang = this.activeLang();

      localStorage.setItem(PERSIST_LANG_KEY, currentLang);

      const dir = this.direction() === 'rtl' ? 'rtl' : 'ltr';
      this.renderer.setAttribute(document.documentElement, 'dir', dir);
      this.renderer.setAttribute(document.documentElement, 'lang', currentLang);
    });
  }

  changeLang(lang: string) {
    this.translocoService.setActiveLang(lang);
    this.activeLang.set(lang);
  }
}
