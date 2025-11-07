import { Component } from '@angular/core';
import { PersonajesListComponent } from '../../componentes/personajes-list/personajes-list';
import { PersonajeFormaularioComponent } from '../../componentes/personaje-formaulario/personaje-formaulario';
import { DragonballService } from '../../services/dragonball-service';

@Component({
  selector: 'app-dragonball-super-page',
  imports: [PersonajesListComponent, PersonajeFormaularioComponent],
  templateUrl: './dragonball-super-page.html',
  styleUrl: './dragonball-super-page.css',
})
export class DragonballSuperPage {
  constructor(public dragonSrv: DragonballService) {}
}
