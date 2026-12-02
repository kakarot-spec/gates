// shared/navbar/navbar.ts
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router'; // Example dependency

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {}
