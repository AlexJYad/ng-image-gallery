import { Component, signal } from '@angular/core';
import { ImageItem } from '../image-item/image-item';
import { Image } from '../../models/image.model';

@Component({
  selector: 'app-gallery',
  imports: [ImageItem],
  templateUrl: './gallery.html',
  styleUrl: './gallery.css',
})
export class Gallery {
  images = signal<Image[]>([
    { id: '1', url: 'https://picsum.photos/id/220/300/400', alt: 'img1' },
    { id: '2', url: 'https://picsum.photos/id/221/300/400', alt: 'img2' },
    { id: '3', url: 'https://picsum.photos/id/222/300/400', alt: 'img3' },
    { id: '4', url: 'https://picsum.photos/id/223/300/400', alt: 'img4' },
    { id: '5', url: 'https://picsum.photos/id/225/300/400', alt: 'img5' },
    { id: '6', url: 'https://picsum.photos/id/227/300/400', alt: 'img5' },
    { id: '7', url: 'https://picsum.photos/id/228/300/400', alt: 'img5' },
    { id: '8', url: 'https://picsum.photos/id/229/300/400', alt: 'img6' },
    { id: '9', url: 'https://picsum.photos/id/230/300/400', alt: 'img6' },
    { id: '10', url: 'https://picsum.photos/id/231/300/400', alt: 'img6' },
    { id: '11', url: 'https://picsum.photos/id/232/300/400', alt: 'img7' },
    { id: '12', url: 'https://picsum.photos/id/233/300/400', alt: 'img7' },
  ]);
}
