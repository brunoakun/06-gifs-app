import { Component } from '@angular/core';
import { MenuCabecera } from './menu-cabecera/menu-cabecera';
import { MenuOpciones } from './menu-opciones/menu-opciones';

@Component({
  selector: 'app-menu-component',
  imports: [MenuCabecera, MenuOpciones],
  templateUrl: './menu-component.html',
  styleUrl: './menu-component.css',
})
export class MenuComponent {

}
