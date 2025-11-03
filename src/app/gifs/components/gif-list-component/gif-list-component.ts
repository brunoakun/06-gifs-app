import { Component, input, Input, Output } from '@angular/core';
import { GifListItemComponent } from './gif-list-item-component/gif-list-item-component';

@Component({
  selector: 'app-gif-list-component',
  imports: [GifListItemComponent],
  templateUrl: './gif-list-component.html',
})
export class GifListComponent {
  //gifs = input.required<string[]>(); // Signal to receive array of image URLs as input
    gifs = input.required<any[]>();
}
