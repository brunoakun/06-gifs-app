import { Component, computed, signal } from '@angular/core';
import { IPersonaje } from '../../interfaces/personaje';



@Component({
  selector: 'app-dragonball-page',
  imports: [],
  templateUrl: './dragonball-page.html',
  styleUrl: './dragonball-page.css',
})
export class DragonballPage {
  // Señales para el form del dragonball
  nombre = signal('');
  poder = signal(0);

  personajes = signal<IPersonaje[]>([
    { id: 1, nombre: 'Goku', poder: 2233 },
  ]);

  enviar() {
    console.log('__enviar()', this.nombre(), this.poder());

    const newPersonaje: IPersonaje = {
      id: this.personajes().length + 1,
      nombre: this.nombre(),
      poder: this.poder(),
    };

    if (this.nombre().length > 0 && this.poder() > 0) {
      this.personajes.update((personajes) => [...personajes, newPersonaje]);
      this.resetForm();
    }
  }

  resetForm() {
    this.nombre.set('');
    this.poder.set(0);
  }
}
