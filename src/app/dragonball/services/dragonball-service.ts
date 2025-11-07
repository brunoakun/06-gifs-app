import { effect, Injectable, signal } from '@angular/core';
import { IPersonaje } from '../interfaces/personaje';

@Injectable({
  providedIn: 'root',
})
export class DragonballService {
  // Lista de personajes
  personajes = signal<IPersonaje[]>([]);

  constructor() {
    this.personajes.set(JSON.parse(localStorage.getItem('personajes') || '[]'));
  }

  saveToLocalStorage = effect(() => {
    console.log(`Han cambiado personajes, contador de personajes ${this.personajes().length}`);
  });

  // añadir personaje a la lista
  addPersonaje(personaje: IPersonaje) {
    this.personajes.update((personajes) => [...personajes, personaje]);
    localStorage.setItem('personajes', JSON.stringify(this.personajes()));
  }
}
