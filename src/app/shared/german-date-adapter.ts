import { Injectable, Provider } from '@angular/core';
import {
  DateAdapter,
  MAT_DATE_FORMATS,
  MAT_DATE_LOCALE,
  MAT_NATIVE_DATE_FORMATS,
  MatDateFormats,
  NativeDateAdapter,
} from '@angular/material/core';

const GERMAN_DATE_FORMATS: MatDateFormats = {
  ...MAT_NATIVE_DATE_FORMATS,
  display: {
    ...MAT_NATIVE_DATE_FORMATS.display,
    dateInput: { day: '2-digit', month: '2-digit', year: 'numeric' },
  },
};

// NativeDateAdapter ignores the locale when parsing and would read 05.12. as May 12th.
@Injectable()
export class GermanDateAdapter extends NativeDateAdapter {
  override parse(value: string): Date | null {
    if (!value.trim()) {
      return null;
    }

    const match = value.trim().match(/^(\d{1,2})\.(\d{1,2})\.([1-9]\d{3})$/);
    if (!match) {
      return this.invalid();
    }

    const [day, month, year] = match.slice(1).map(Number);
    const date = new Date(year, month - 1, day);
    // Date rolls over impossible days, e.g. 31.02. becomes March 3rd.
    return date.getMonth() === month - 1 ? date : this.invalid();
  }
}

export function provideGermanDateAdapter(): Provider[] {
  return [
    { provide: DateAdapter, useClass: GermanDateAdapter },
    { provide: MAT_DATE_LOCALE, useValue: 'de-AT' },
    { provide: MAT_DATE_FORMATS, useValue: GERMAN_DATE_FORMATS },
  ];
}
