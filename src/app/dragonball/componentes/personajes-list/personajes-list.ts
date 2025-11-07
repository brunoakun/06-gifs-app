import { Component, input, signal } from '@angular/core';
import type { IPersonaje } from '../../interfaces/personaje';

@Component({
  selector: 'app-personajes-list-Component',
  imports: [],
  templateUrl: './personajes-list.html',
  styleUrl: './personajes-list.css',
})
export class PersonajesListComponent {
  // Input signal
  listNombre = input.required<string>();
  personajes = input.required<IPersonaje[]>();
}
