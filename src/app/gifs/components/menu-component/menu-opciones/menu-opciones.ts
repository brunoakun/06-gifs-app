import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

interface IMenuOpcion {
  icon: string;
  label: string;
  subLabel: string;
  route: string;
}

@Component({
  selector: 'app-menu-opciones',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './menu-opciones.html',
  styleUrl: './menu-opciones.css',
})
export class MenuOpciones {
  opciones: IMenuOpcion[] = [
    {
      icon: 'fa-solid fa-chart-line',
      label: 'Trending',
      subLabel: 'Los gifs del momento',
      route: '/dashboard/trending',
    },
    {
      icon: 'fa-solid fa-magnifying-glass',
      label: 'Search',
      subLabel: 'Buscar gifs',
      route: '/dashboard/search',
    },
    {
      icon: 'fa-solid fa-signal',
      label: 'Signals',
      subLabel: 'Signals',
      route: '/dashboard/signals',
    },
    {
      icon: 'fa-solid fa-dragon',
      label: 'Dragon',
      subLabel: 'Dragon Ball',
      route: '/dashboard/dragonball',
    },
    {
      icon: 'fa-solid fa-dragon',
      label: 'Super Dragon',
      subLabel: 'Dragon Ball SUPER',
      route: '/dashboard/dragonball-super',
    },
  ];

  constructor() {
    console.log(this.opciones);
  }
}
