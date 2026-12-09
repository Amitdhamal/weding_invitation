import { Component, HostListener} from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { WEDDING } from '../../config';
import { SectionTitleComponent } from '../section-title/section-title.component';

type GalleryMedia = { src: string; type: 'image' | 'video' };
type GalleryAlbum = {
  title: string;
  subtitle: string;
  isNewasset: boolean;
  coverTone: 'maroon' | 'amber';
  media: GalleryMedia[];
};

@Component({
  selector: 'app-gallery', standalone: true, imports: [SectionTitleComponent, NgTemplateOutlet],
  templateUrl: './gallery.component.html',
  styleUrls: ['./gallery.component.scss'],
})
export class GalleryComponent {
  w = WEDDING;
  albums: GalleryAlbum[] = WEDDING.albums.map((album, index) => ({
    title: album.title,
    subtitle: album.subtitle,
    isNewasset: 'isNewasset' in album && album.isNewasset === true,
    coverTone: index % 2 === 1 ? 'amber' : 'maroon',
    media: [
      ...album.photos.map(src => ({ src, type: 'image' as const })),
      ...album.videos.map(src => ({ src, type: 'video' as const })),
    ],
  }));
  selectedAlbum: GalleryAlbum | null = null;
  selectedMedia: GalleryMedia | null = null;
  isOpen = false;
  isOpening = false;
  isClosing = false;
  currentIndex = 0;
  flipDirection: -1 | 0 | 1 = 0;
  private flipTargetIndex = 0;
  private flipTimer?: ReturnType<typeof setTimeout>;
  private openingTimer?: ReturnType<typeof setTimeout>;
  private closingTimer?: ReturnType<typeof setTimeout>;
  private returnFocus?: HTMLButtonElement;

  get media(): GalleryMedia[] {
    return this.selectedAlbum?.media ?? [];
  }

  get currentMedia(): GalleryMedia {
    return this.media[this.currentIndex];
  }

  get targetMedia(): GalleryMedia {
    return this.media[this.flipTargetIndex];
  }

  get leftMedia(): GalleryMedia | null {
    const index = this.flipDirection === 1
      ? this.currentIndex
      : this.flipDirection === -1
        ? this.flipTargetIndex - 1
        : this.currentIndex - 1;
    return index >= 0 ? this.media[index] : null;
  }

  get displayMedia(): GalleryMedia {
    return this.flipDirection === 0 ? this.currentMedia : this.targetMedia;
  }

  get flipFrontMedia(): GalleryMedia {
    return this.flipDirection === 1 ? this.currentMedia : this.targetMedia;
  }

  get flipBackMedia(): GalleryMedia {
    return this.flipDirection === 1 ? this.targetMedia : this.currentMedia;
  }

  get displayedPageNumber(): number {
    return (this.flipDirection === 0 ? this.currentIndex : this.flipTargetIndex) + 1;
  }

  get leftPageNumber(): number {
    return this.flipDirection === 1
      ? this.currentIndex + 1
      : this.flipDirection === -1
        ? this.flipTargetIndex
        : this.currentIndex;
  }

  selectAlbum(album: GalleryAlbum) {
    this.selectedAlbum = album;
    console.log('Selected album:', album);
    this.currentIndex = 0;
    this.scrollToGallery();
  }

  returnToShelf() {
    if (this.openingTimer !== undefined) clearTimeout(this.openingTimer);
    if (this.closingTimer !== undefined) clearTimeout(this.closingTimer);
    this.openingTimer = undefined;
    this.closingTimer = undefined;
    this.isOpening = false;
    this.isClosing = false;
    this.isOpen = false;
    this.selectedAlbum = null;
    this.scrollToGallery();
  }

  private scrollToGallery() {
    document.getElementById('gallery-shelf')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  openAlbum() {
    this.currentIndex = 0;
    if (this.isOpening || this.isOpen) return;
    this.isOpening = true;
    this.openingTimer = setTimeout(() => this.finishOpening(), 760);
  }

  finishOpening() {
    if (!this.isOpening) return;
    if (this.openingTimer !== undefined) clearTimeout(this.openingTimer);
    this.openingTimer = undefined;
    this.isOpening = false;
    this.isOpen = true;
  }

  closeAlbum() {
    if (this.flipDirection !== 0 || this.isClosing) return;
    this.isClosing = true;
    this.closingTimer = setTimeout(() => this.finishClosing(), 760);
  }

  finishClosing() {
    if (!this.isClosing) return;
    if (this.closingTimer !== undefined) clearTimeout(this.closingTimer);
    this.closingTimer = undefined;
    this.isClosing = false;
    this.isOpen = false;
  }

  turnPage(direction: -1 | 1) {
    if (this.flipDirection !== 0) return;

    const targetIndex = this.currentIndex + direction;
    if (targetIndex < 0 || targetIndex >= this.media.length) return;

    this.flipTargetIndex = targetIndex;
    this.flipDirection = direction;
    this.flipTimer = setTimeout(() => this.finishFlip(), 800);
  }

  finishFlip() {
    if (this.flipDirection === 0) return;
    if (this.flipTimer !== undefined) clearTimeout(this.flipTimer);
    this.flipTimer = undefined;
    this.currentIndex = this.flipTargetIndex;
    this.flipDirection = 0;
  }

  openMedia(media: GalleryMedia, trigger: HTMLButtonElement) {
    this.selectedMedia = media;
    this.returnFocus = trigger;
  }

  closeMedia() {
    this.selectedMedia = null;
    this.returnFocus?.focus();
    this.returnFocus = undefined;
  }

  @HostListener('document:keydown.escape')
  closeOnEscape() {
    if (this.selectedMedia) this.closeMedia();
  }

  hide(e: Event) {
    (e.target as HTMLElement).style.visibility = 'hidden';
  }
}
