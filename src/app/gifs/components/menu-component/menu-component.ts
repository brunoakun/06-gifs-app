import { Component } from '@angular/core';
import { MenuCabecera } from './menu-cabecera/menu-cabecera';
import { MenuOpciones } from './menu-opciones/menu-opciones';

@Component({
  selector: 'app-menu-component',
  imports: [MenuCabecera, MenuOpciones],
  templateUrl: './menu-component.html',
})
export class MenuComponent {

}
