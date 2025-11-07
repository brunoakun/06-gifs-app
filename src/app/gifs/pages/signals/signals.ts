import { UpperCasePipe } from '@angular/common';
import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-signalsPage',
  imports: [UpperCasePipe],
  templateUrl: './signals.html',
  styleUrl: './signals.css',
})
export class SignalsPage {
  counter = 10;
  counterSignal = signal(10); // Señal de lectura/Escritura

  // Signals
  name = signal('Spidderman');
  age = signal(25);

  // Signals computadas (solo lectura)
  heroDescription = computed(() => {
    const description = `${this.name()} - ${this.age()}`;
    return description;
  });

  heroCapitalizado = computed(() => {
    return this.name().toUpperCase();
  });

  increaseBy(value: number) {
    this.counter += value;
    this.counterSignal.update((current) => current + value);
  }

  resetCounter() {
    this.counter = 0;
    this.counterSignal.set(0);
  }

  changeHero() {
    this.name.set('Bruce Wayne');
    this.age.set(45);
  }

  cambiarEdad() {
    this.age.update((current) => current + 12);
  }

  resetForm() {
    this.name.set('Spidderman');
    this.age.set(25);
  }
}
