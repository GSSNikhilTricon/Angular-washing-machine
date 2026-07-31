// src/app/app.component.ts
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  readonly themes = ['light', 'dark', 'ocean', 'forest'];
  currentTheme = 'light';

  get themeLabel(): string {
    return this.currentTheme.charAt(0).toUpperCase() + this.currentTheme.slice(1);
  }

  ngOnInit(): void {
    const stored = localStorage.getItem('theme');
    this.currentTheme = this.themes.includes(stored!) ? stored! : 'light';
    this.applyTheme();
  }

  toggleTheme(): void {
    const idx = this.themes.indexOf(this.currentTheme);
    this.currentTheme = this.themes[(idx + 1) % this.themes.length];
    this.applyTheme();
    localStorage.setItem('theme', this.currentTheme);
  }

  private applyTheme(): void {
    document.body.classList.remove(...this.themes.map(t => 'theme-' + t));
    if (this.currentTheme !== 'light') {
      document.body.classList.add('theme-' + this.currentTheme);
    }
  }
}
