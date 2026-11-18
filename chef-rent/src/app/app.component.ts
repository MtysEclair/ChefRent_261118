import { Component } from '@angular/core';
import { Navbar } from './navbar/navbar.component';
import { ChefsComponent } from './chefs/chefs.component';

@Component({
  selector: 'app-root',
  imports: [Navbar, ChefsComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class App {}