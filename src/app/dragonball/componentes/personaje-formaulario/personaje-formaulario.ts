import { Component, output, signal } from '@angular/core';
import { IPersonaje } from '../../interfaces/personaje';
import { JsonPipe } from '@angular/common';

@Component({
  selector: 'app-personaje-formaulario-component',
  imports: [JsonPipe],
  templateUrl: './personaje-formaulario.html',
  styleUrl: './personaje-formaulario.css',
})
export class PersonajeFormaularioComponent {
  nombre = signal('');
  poder = signal(0);

  newPersonaje = output<IPersonaje>(); // señal de output

  enviar() {
    if (this.nombre().length == 0 || this.poder() == 0) {
      console.log('no se puede enviar');
      return;
    }

    const nuevoPersonaje: IPersonaje = {
      id: Math.floor(Math.random() * 1000),
      nombre: this.nombre(),
      poder: this.poder(),
    };

    console.log('__addPersonaje()', nuevoPersonaje);
    this.newPersonaje.emit(nuevoPersonaje); // Emite el nuevo personaje
    this.resetForm();
  }

  resetForm() {
    this.nombre.set('');
    this.poder.set(0);
  }
}
