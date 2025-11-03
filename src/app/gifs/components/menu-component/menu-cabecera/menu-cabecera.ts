import { Component } from '@angular/core';
import { environment } from '../../../../../environments/environment';

@Component({
  selector: 'app-menu-cabecera',
  imports: [],
  templateUrl: './menu-cabecera.html',
  styleUrl: './menu-cabecera.css',
})
export class MenuCabecera {
  env = environment;
}
