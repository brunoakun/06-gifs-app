import { Component, input, Input } from '@angular/core';

@Component({
  selector: 'app-gif-list-item-component',
  imports: [],
  templateUrl: './gif-list-item-component.html',
})
export class GifListItemComponent {
  imageUrl = input.required<string>();    // Signal to receive image URL as input
}
