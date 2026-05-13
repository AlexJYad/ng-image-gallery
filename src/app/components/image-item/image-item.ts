import { Component, input, ChangeDetectionStrategy, signal } from '@angular/core';
import { Image } from '../../models/image.model';

@Component({
  selector: 'app-image-item',
  imports: [],
  templateUrl: './image-item.html',
  styleUrl: './image-item.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ImageItem {
  image = input.required<Image>();
  isHighlighted = input<boolean>(false);

  protected highlighted = signal(false);

  ngOnInit() {
    this.highlighted.set(this.isHighlighted());
  }

  toggleHighlight() {
    this.highlighted.set(!this.highlighted());
  }
}
