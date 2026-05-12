import { Component, input } from '@angular/core';
import { Image } from '../../models/image.model';

@Component({
  selector: 'app-image-item',
  imports: [],
  templateUrl: './image-item.html',
  styleUrl: './image-item.css',
})
export class ImageItem {
  image = input.required<Image>();
  isHilighted = false;

  toggleHighlight() {
    this.isHilighted = !this.isHilighted;
  }
}
