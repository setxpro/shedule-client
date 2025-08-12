import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ThemeService {

  private theme = new BehaviorSubject<string>('dark');
  themeInformation = this.theme.asObservable();

  constructor() {
    const storage = localStorage.getItem('THEME-SCHEDULE-CLIENT')

    if (storage) {
      this.theme.next(storage);

      const linkElement = document.querySelector('html');

      if (linkElement !== null) {
        if (storage == 'dark') {
            linkElement.classList.add('my-app-dark')
        }
      }
    }
  }

  toggleDarkMode() {
      const element = document.querySelector('html')

      if (element !== null) {
        element.classList.toggle('my-app-dark')

        const themeValue = element.classList[0] != undefined ? 'dark' : 'light'
        localStorage.setItem('THEME-SCHEDULE-CLIENT', themeValue);
        this.theme.next(themeValue);
      }
  }
}
