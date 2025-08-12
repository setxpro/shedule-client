import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';

import { ToggleButtonModule } from 'primeng/togglebutton';
import { FormsModule } from '@angular/forms';
import { ThemeService } from '../../services/theme.service';

@Component({
  selector: 'app-theme-button',
  imports: [ToggleButtonModule, FormsModule, CommonModule],
  templateUrl: './theme-button.component.html',
  styleUrl: './theme-button.component.scss'
})
export class ThemeButtonComponent {

  themeService = inject(ThemeService);

  themeData!: string;
  isDarkTheme: boolean = true;

  ngOnInit() {
    this.themeService.themeInformation.subscribe(data => {
      this.themeData = data;

      if (data == 'dark'){
        this.isDarkTheme = true;
      } else {
        this.isDarkTheme = false;
      }
    });
  }

  toggleLightDark(){
    this.themeService.toggleDarkMode();
  }

}
