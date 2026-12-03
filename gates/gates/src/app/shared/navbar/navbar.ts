import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'navbar',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css'],
})
export class Navbar {
  isOpen = false;

  toggleMenu(): void {
    this.isOpen = !this.isOpen;
  }
}
