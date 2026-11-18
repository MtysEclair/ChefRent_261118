import { Component, inject, signal } from '@angular/core';
import { Chef } from '../models/chef';
import { ChefService } from '../services/chef.service';

@Component({
  selector: 'app-chefs',
  templateUrl: './chefs.component.html',
  styleUrl: './chefs.component.css',
})
export class ChefsComponent {
  private readonly chefService = inject(ChefService);

  readonly chefs = signal<Chef[]>([]);

  constructor() {
    this.chefService.getChefs().subscribe((data) => {
      this.chefs.set(data);
    });
  }

  berel(chef: Chef): void {
    alert(`Kiválasztott szakács: ${chef.name}`);
  }
}