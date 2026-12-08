import { Component, inject, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-navbar',
  styleUrl: './navbar.component.scss',
  templateUrl: './navbar.component.html',
})
export class NavbarComponent {
        isLight: boolean = true;

        changeTheme() {
                this.isLight = !this.isLight;
                if (!this.isLight) {
                        document.body.dataset['themeValue'] = "Dark";
                } else if (this.isLight) {
                        document.body.dataset['themeValue'] = "Light";
                }
        }
}
