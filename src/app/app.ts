import { Component, ViewChild } from '@angular/core';
import { MatSidenav } from '@angular/material/sidenav';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css',
})
export class App {
  title = 'Bank Transaction Analyzer';

  @ViewChild('sidenav') sidenav!: MatSidenav;

  constructor() // private router: Router // Remove if not needed here anymore
  {}

  toggleSidenav(): void {
    this.sidenav.toggle();
  }
}
